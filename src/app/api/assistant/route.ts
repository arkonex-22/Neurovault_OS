import { NextResponse } from "next/server";
import { z } from "zod";

import { generateAssistantResponse } from "@/lib/ai";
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
  }));

  try {
    const response = await generateAssistantResponse({
      prompt: payload.prompt,
      notes: serializedNotes,
      tasks: serializedTasks,
    });
    const now = new Date();
    const collection = await assistantMessagesCollection();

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
        content: response.content ?? "",
        mode: response.mode,
        createdAt: new Date(now.getTime() + 1),
        updatedAt: new Date(now.getTime() + 1),
      },
    ]);

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "AI provider unavailable",
      },
      { status: 502 },
    );
  }
}
