import { and, eq, inArray } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { NewEvents } from "~~/lib/database/schema";
import * as schema from "~~/lib/database/schema";
import { useDrizzle } from "~~/server/utils/useDrizzle";

export class EventLogRepository {
  private db: PostgresJsDatabase<typeof schema>;

  constructor(db?: PostgresJsDatabase<typeof schema>) {
    // Allow dependency injection, but fallback to useDrizzle() if not provided
    this.db = db ?? useDrizzle();
  }

  async createEvent(event: NewEvents) {
    return await this.db.insert(schema.events).values(event).returning();
  }

  async createEvents(events: NewEvents[]) {
    return await this.db.insert(schema.events).values(events).returning();
  }

  async getEventsByOrganization(organizationId: string) {
    return await this.db.select().from(schema.events).where(eq(schema.events.organizationId, organizationId));
  }

  async deleteEventsByIds(ids: number[], organizationId: string) {
    return await this.db.delete(schema.events).where(and(inArray(schema.events.id, ids), eq(schema.events.organizationId, organizationId)));
  }
}
