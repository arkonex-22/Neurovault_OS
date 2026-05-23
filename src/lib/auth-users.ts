import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import type { UserDocument } from "@/lib/db-types";
import { usersCollection } from "@/lib/repositories";

type StoredUser = Omit<UserDocument, "_id" | "createdAt" | "updatedAt"> & {
  _id: string;
  createdAt: string;
  updatedAt: string;
};

type AuthUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
};

const dataDir = path.join(process.cwd(), ".data");
const usersFile = path.join(dataDir, "auth-users.json");

async function readLocalUsers(): Promise<StoredUser[]> {
  try {
    const file = await readFile(usersFile, "utf8");

    return JSON.parse(file) as StoredUser[];
  } catch {
    return [];
  }
}

async function writeLocalUsers(users: StoredUser[]) {
  await mkdir(dataDir, { recursive: true });
  await writeFile(usersFile, JSON.stringify(users, null, 2));
}

function isMongoUnavailable(error: unknown) {
  const message = error instanceof Error ? error.message : "";

  return (
    message.includes("MONGODB_URI") ||
    message.includes("Invalid scheme") ||
    message.includes("connection string") ||
    message.includes("ECONNREFUSED") ||
    message.includes("ENOTFOUND") ||
    message.includes("querySrv") ||
    message.includes("authentication failed")
  );
}

function canUseLocalAuthFallback() {
  return process.env.NODE_ENV !== "production";
}

export async function findAuthUserByEmail(email: string): Promise<AuthUser | null> {
  const normalizedEmail = email.toLowerCase();

  try {
    const users = await usersCollection();
    const user = await users.findOne({ email: normalizedEmail });

    if (!user?._id) {
      return null;
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
    };
  } catch (error) {
    if (!isMongoUnavailable(error) || !canUseLocalAuthFallback()) {
      throw error;
    }

    const users = await readLocalUsers();
    const user = users.find((candidate) => candidate.email === normalizedEmail);

    if (!user) {
      return null;
    }

    return {
      id: user._id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
    };
  }
}

export async function createAuthUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}) {
  const email = input.email.toLowerCase();
  const now = new Date();

  try {
    const users = await usersCollection();
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return { ok: false as const, reason: "exists" as const };
    }

    await users.insertOne({
      name: input.name,
      email,
      passwordHash: input.passwordHash,
      createdAt: now,
      updatedAt: now,
    });

    return { ok: true as const, mode: "database" as const };
  } catch (error) {
    if (!isMongoUnavailable(error) || !canUseLocalAuthFallback()) {
      throw error;
    }

    const users = await readLocalUsers();
    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      return { ok: false as const, reason: "exists" as const };
    }

    users.push({
      _id: `local-${randomUUID()}`,
      name: input.name,
      email,
      passwordHash: input.passwordHash,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    });

    await writeLocalUsers(users);

    return { ok: true as const, mode: "local" as const };
  }
}
