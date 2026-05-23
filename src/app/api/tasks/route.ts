import { NextResponse } from "next/server";
import { z } from "zod";

import { serializeDocument } from "@/lib/db-types";
import { tasksCollection } from "@/lib/repositories";
import { getRequestUserId } from "@/lib/request-user";

const taskSchema = z.object({
  title: z.string().trim().min(1),
  context: z.string().trim().min(1).default("General"),
  due: z.string().trim().min(1).default("Later"),
  status: z.enum(["todo", "done"]).default("todo"),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});

export async function GET() {
  const userId = await getRequestUserId();
  const collection = await tasksCollection();
  const tasks = await collection
    .find({ userId })
    .sort({ updatedAt: -1 })
    .toArray();

  return NextResponse.json({
    tasks: tasks.map(serializeDocument),
  });
}

export async function POST(request: Request) {
  const userId = await getRequestUserId();
  const payload = taskSchema.parse(await request.json());
  const now = new Date();

  const task = {
    userId,
    title: payload.title,
    context: payload.context,
    due: payload.due,
    status: payload.status,
    priority: payload.priority,
    createdAt: now,
    updatedAt: now,
  };

  const collection = await tasksCollection();
  const result = await collection.insertOne(task);

  return NextResponse.json(
    {
      task: serializeDocument({
        ...task,
        _id: result.insertedId,
      }),
    },
    { status: 201 },
  );
}
