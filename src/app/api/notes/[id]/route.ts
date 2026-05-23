import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { z } from "zod";

import { serializeDocument } from "@/lib/db-types";
import { notesCollection } from "@/lib/repositories";
import { getRequestUserId, isAuthRequiredError } from "@/lib/request-user";

const updateNoteSchema = z.object({
  title: z.string().trim().min(1).optional(),
  category: z.string().trim().min(1).optional(),
  excerpt: z.string().trim().optional(),
  content: z.string().trim().optional(),
  summary: z.string().trim().optional(),
  pinned: z.boolean().optional(),
});

function getObjectId(id: string) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

export async function PATCH(
  request: Request,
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

  const payload = updateNoteSchema.parse(await request.json());
  const collection = await notesCollection();
  const result = await collection.findOneAndUpdate(
    { _id: objectId, userId },
    {
      $set: {
        ...payload,
        updatedAt: new Date(),
      },
    },
    { returnDocument: "after" },
  );

  if (!result) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ note: serializeDocument(result) });
}

export async function DELETE(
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
  const result = await collection.deleteOne({ _id: objectId, userId });

  if (!result.deletedCount) {
    return NextResponse.json({ error: "Note not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
