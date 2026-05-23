import type { ObjectId } from "mongodb";

export type NoteDocument = {
  _id?: ObjectId;
  userId: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  summary: string;
  pinned: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type TaskDocument = {
  _id?: ObjectId;
  userId: string;
  title: string;
  context: string;
  due: string;
  status: "todo" | "done";
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
};

export type UserDocument = {
  _id?: ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
};

export type AssistantMessageDocument = {
  _id?: ObjectId;
  userId: string;
  role: "assistant" | "user";
  content: string;
  mode: "ai" | "ollama" | "local";
  createdAt: Date;
  updatedAt: Date;
};

export function serializeDocument<T extends { _id?: ObjectId; createdAt?: Date; updatedAt?: Date }>(
  document: T,
) {
  return {
    ...document,
    _id: document._id?.toString(),
    createdAt: document.createdAt?.toISOString(),
    updatedAt: document.updatedAt?.toISOString(),
  };
}
