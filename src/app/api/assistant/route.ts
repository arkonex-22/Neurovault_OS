import { NextResponse } from "next/server";
import { z } from "zod";

import { generateAssistantResponseStream } from "@/lib/ai";
import { serializeDocument } from "@/lib/db-types";
import {
  assistantMessagesCollection,
  notesCollection,
  tasksCollection,
} from "@/lib/repositories";
import { getRequestUserId } from "@/lib/request-user";

const assistantSchema = z.object({
  prompt: z.string().trim().min(1).max(4000),
});
const maxContextItems = 8;

function formatUpdated(value?: string) {
  if (!value) {
    return "Just now";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function tokenize(value: string) {
  return new Set(
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((token) => token.length > 2),
  );
}

function rankByPrompt<T>(items: T[], prompt: string, getText: (item: T) => string) {
  const tokens = tokenize(prompt);

  if (tokens.size === 0) {
    return items.slice(0, maxContextItems);
  }

  return items
    .map((item) => {
      const searchable = getText(item).toLowerCase();
      let score = 0;

      for (const token of tokens) {
        if (searchable.includes(token)) {
          score += 1;
        }
      }

      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item)
    .slice(0, maxContextItems);
}

export async function GET() {
  const userId = await getRequestUserId();
  const collection = await assistantMessagesCollection();
  const messages = await collection
    .find({ userId })
    .sort({ createdAt: 1 })
    .limit(80)
    .toArray();

  return NextResponse.json({
    messages: messages.map(serializeDocument),
  });
}

export async function DELETE() {
  const userId = await getRequestUserId();
  const collection = await assistantMessagesCollection();

  await collection.deleteMany({ userId });

  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  const payload = assistantSchema.parse(await request.json());
  const userId = await getRequestUserId();
  const [notes, tasks] = await Promise.all([
    notesCollection().then((collection) =>
      collection.find({ userId }).sort({ pinned: -1, updatedAt: -1 }).limit(20).toArray(),
    ),
    tasksCollection().then((collection) =>
      collection.find({ userId }).sort({ updatedAt: -1 }).limit(20).toArray(),
    ),
  ]);
  const serializedNotes = notes.map(serializeDocument).map((note) => ({
    id: note._id ?? "",
    title: note.title,
    category: note.category,
    updated: formatUpdated(note.updatedAt),
    pinned: note.pinned,
    excerpt: note.excerpt,
    content: note.content,
    summary: note.summary,
  }));
  const serializedTasks = tasks.map(serializeDocument).map((task) => ({
    id: task._id ?? "",
    title: task.title,
    context: task.context,
    due: task.due,
    status: task.status,
    priority: task.priority ?? "medium",
  }));
  const contextNotes =
    rankByPrompt(
      serializedNotes,
      payload.prompt,
      (note) => `${note.title} ${note.category} ${note.excerpt} ${note.content} ${note.summary}`,
    ) || serializedNotes.slice(0, maxContextItems);
  const contextTasks =
    rankByPrompt(
      serializedTasks,
      payload.prompt,
      (task) => `${task.title} ${task.context} ${task.due} ${task.status}`,
    ) || serializedTasks.slice(0, maxContextItems);

  try {
    const response = await generateAssistantResponseStream({
      prompt: payload.prompt,
      notes: contextNotes.length > 0 ? contextNotes : serializedNotes.slice(0, maxContextItems),
      tasks: contextTasks.length > 0 ? contextTasks : serializedTasks.slice(0, maxContextItems),
    });
    const encoder = new TextEncoder();
    const reader = response.stream.getReader();
    const collection = await assistantMessagesCollection();

    let fullContent = "";

    return new Response(
      new ReadableStream({
        async start(controller) {
          try {
            while (true) {
              const { done, value } = await reader.read();

              if (done) {
                break;
              }

              fullContent += value;
              controller.enqueue(encoder.encode(value));
            }

            const now = new Date();

            await collection.insertMany([
              {
                userId,
                role: "user",
                content: payload.prompt,
                mode: response.mode,
                createdAt: now,
                updatedAt: now,
              },
              {
                userId,
                role: "assistant",
                content: fullContent,
                mode: response.mode,
                createdAt: new Date(now.getTime() + 1),
                updatedAt: new Date(now.getTime() + 1),
              },
            ]);

            controller.close();
          } catch (streamError) {
            controller.error(streamError);
          }
        },
      }),
      {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          "X-AI-Mode": response.mode,
        },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "AI provider unavailable",
      },
      { status: 502 },
    );
  }
}
