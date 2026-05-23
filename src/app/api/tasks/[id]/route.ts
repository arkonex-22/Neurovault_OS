import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { z } from "zod";

import { serializeDocument } from "@/lib/db-types";
import { tasksCollection } from "@/lib/repositories";
import { getRequestUserId, isAuthRequiredError } from "@/lib/request-user";

const updateTaskSchema = z.object({
  title: z.string().trim().min(1).optional(),
  context: z.string().trim().min(1).optional(),
  due: z.string().trim().min(1).optional(),
  status: z.enum(["todo", "done"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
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
    return NextResponse.json({ error: "Invalid task id" }, { status: 400 });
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

  const payload = updateTaskSchema.parse(await request.json());
  const collection = await tasksCollection();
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
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({ task: serializeDocument(result) });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const objectId = getObjectId(id);

  if (!objectId) {
    return NextResponse.json({ error: "Invalid task id" }, { status: 400 });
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

  const collection = await tasksCollection();
  const result = await collection.deleteOne({ _id: objectId, userId });

  if (!result.deletedCount) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
