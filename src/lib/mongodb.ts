import "server-only";

import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "neurovault_os";

declare global {
  var _neurovaultMongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoClientPromise() {
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it to .env.local before using database routes.");
  }

  if (!globalThis._neurovaultMongoClientPromise) {
    const client = new MongoClient(uri);

    globalThis._neurovaultMongoClientPromise = client.connect();
  }

  return globalThis._neurovaultMongoClientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const mongoClient = await getMongoClientPromise();

  return mongoClient.db(dbName);
}
