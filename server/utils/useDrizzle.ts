import { drizzle } from "drizzle-orm/postgres-js";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "../../lib/database/schema";
import { config } from "dotenv";

config();

let db: PostgresJsDatabase<typeof schema> | null = null;

export function useDrizzle() {
  if (db) {
    return db;
  }

  const connectionString = process.env.NUXT_DATABASE_URL || process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("Database connection string not found. Please set NUXT_DATABASE_URL or DATABASE_URL environment variable.");
  }

  // Configure postgres with connection limits
  const client = postgres(connectionString, {
    max: 10, // Maximum number of connections in the pool
    idle_timeout: 20, // Close idle connections after 20 seconds
    max_lifetime: 60 * 30 // Close connections after 30 minutes
  });

  db = drizzle(client, { schema });
  return db;
}
