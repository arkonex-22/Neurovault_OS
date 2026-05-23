import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

import { generateNoteSummary } from "@/lib/ai";
import { serializeDocument } from "@/lib/db-types";
import { notesCollection } from "@/lib/repositories";
import { getRequestUserId, isAuthRequiredError } from "@/lib/request-user";

function getObjectId(id: string) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const objectId = getObjectId(id);

  if (!objectId) {
    return NextResponse.json({ error: "Invalid note id" }, { status: 400 });
  }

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
  const note = await collection.findOne({ _id: objectId, userId });

  if (!note) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  const response = await generateNoteSummary({
    title: note.title,
    category: note.category,
    content: note.content,
  });
  const updatedNote = await collection.findOneAndUpdate(
    { _id: objectId, userId },
    {
      $set: {
        summary: response.content,
        updatedAt: new Date(),
      },
    },
    { returnDocument: "after" },
  );

  if (!updatedNote) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({
    mode: response.mode,
    note: serializeDocument(updatedNote),
  });
}
