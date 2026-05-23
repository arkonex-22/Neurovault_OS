import "server-only";

import type { Collection } from "mongodb";

import type {
  AssistantMessageDocument,
  NoteDocument,
  TaskDocument,
  UserDocument,
} from "@/lib/db-types";
import { getMongoDb } from "@/lib/mongodb";

export async function notesCollection(): Promise<Collection<NoteDocument>> {
  const db = await getMongoDb();

  return db.collection<NoteDocument>("notes");
}

export async function tasksCollection(): Promise<Collection<TaskDocument>> {
  const db = await getMongoDb();

  return db.collection<TaskDocument>("tasks");
}

export async function usersCollection(): Promise<Collection<UserDocument>> {
  const db = await getMongoDb();

  return db.collection<UserDocument>("users");
}

export async function assistantMessagesCollection(): Promise<Collection<AssistantMessageDocument>> {
  const db = await getMongoDb();

  return db.collection<AssistantMessageDocument>("assistantMessages");
}
