import { eq, and } from "drizzle-orm";
import { todo } from "~~/lib/database/schema";
import type { InferInsertModel, InferSelectModel } from "drizzle-orm";

export type Todo = InferSelectModel<typeof todo>;
export type NewTodo = InferInsertModel<typeof todo>;

export const todoRepository = {
  async create(data: NewTodo): Promise<Todo> {
    const db = useDrizzle();
    const [created] = await db.insert(todo).values(data).returning();
    return created;
  },

  async findAll(organizationId: string): Promise<Todo[]> {
    const db = useDrizzle();
    return db.select().from(todo).where(eq(todo.organizationId, organizationId));
  },

  async findById(id: number, organizationId: string): Promise<Todo | undefined> {
    const db = useDrizzle();
    const [result] = await db
      .select()
      .from(todo)
      .where(and(eq(todo.id, id), eq(todo.organizationId, organizationId)));
    return result;
  },

  async update(id: number, organizationId: string, data: Partial<NewTodo>): Promise<Todo | undefined> {
    const db = useDrizzle();
    const [updated] = await db
      .update(todo)
      .set(data)
      .where(and(eq(todo.id, id), eq(todo.organizationId, organizationId)))
      .returning();
    return updated;
  },

  async delete(id: number, organizationId: string): Promise<boolean> {
    const db = useDrizzle();
    const result = await db
      .delete(todo)
      .where(and(eq(todo.id, id), eq(todo.organizationId, organizationId)))
      .returning();
    return result.length > 0;
  }
};
