import { NextResponse } from "next/server";
import { z } from "zod";

import { serializeDocument } from "@/lib/db-types";
import { notesCollection } from "@/lib/repositories";
import { getRequestUserId, isAuthRequiredError } from "@/lib/request-user";

const noteSchema = z.object({
  title: z.string().trim().min(1),
  category: z.string().trim().min(1).default("General"),
  excerpt: z.string().trim().optional(),
  content: z.string().trim().default(""),
  summary: z.string().trim().optional(),
  pinned: z.boolean().optional(),
});

function createExcerpt(content: string) {
  if (!content) {
    return "No content yet. Start writing to build this note.";
  }

  return content.length > 140 ? `${content.slice(0, 137)}...` : content;
}

export async function GET() {
  let userId: string;

  try {
    userId = await getRequestUserId();
  } catch (error) {
    if (isAuthRequiredError(error)) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    throw error;
  }

  const collection = await notesCollection();
  const notes = await collection
    .find({ userId })
    .sort({ pinned: -1, updatedAt: -1 })
    .toArray();

  return NextResponse.json({
    notes: notes.map(serializeDocument),
  });
}

export async function POST(request: Request) {
  let userId: string;

  try {
    userId = await getRequestUserId();
  } catch (error) {
    if (isAuthRequiredError(error)) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    throw error;
  }

  const payload = noteSchema.parse(await request.json());
  const now = new Date();
  const content = payload.content;

  const note = {
    userId,
    title: payload.title,
    category: payload.category,
    excerpt: payload.excerpt || createExcerpt(content),
    content,
    summary:
      payload.summary ||
      "AI summary will appear here once this note has enough context.",
    pinned: payload.pinned ?? false,
    createdAt: now,
    updatedAt: now,
  };

  const collection = await notesCollection();
  const result = await collection.insertOne(note);

  return NextResponse.json(
    {
      note: serializeDocument({
        ...note,
        _id: result.insertedId,
      }),
    },
    { status: 201 },
  );
}
