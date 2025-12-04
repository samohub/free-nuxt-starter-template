import { createInsertSchema, createSelectSchema, createUpdateSchema } from "drizzle-zod";
import { todo } from "~~/lib/database/schema";
import { z } from "zod";

export const todoSelectSchema = createSelectSchema(todo);
export const todoInsertSchema = createInsertSchema(todo);
export const todoUpdateSchema = createUpdateSchema(todo);

export type TodoSelectSchema = z.infer<typeof todoSelectSchema>;
export type TodoInsertSchema = z.infer<typeof todoInsertSchema>;
export type TodoUpdateSchema = z.infer<typeof todoUpdateSchema>;
