import * as schema from "./schema.ts";
import { reset } from "drizzle-seed";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { config } from "dotenv";

config();

async function main() {
  try {
    const client = postgres(process.env.NUXT_DATABASE_URL!);
    const db = drizzle(client, { schema });
    await reset(db, schema);
    console.log("Database reset successfully");
    process.exit(0);
  } catch (error) {
    console.error("Failed to reset database:", error);
    process.exit(1);
  }
}

main();
