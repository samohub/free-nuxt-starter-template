import { todoService } from "~~/server/utils/services/todo.service";
import { todoInsertSchema } from "~~/shared/utils/zodSchemas";

export default defineEventHandler(async (event) => {
  const organizationId = await getOrganizationId(event);
  const body = await readValidatedBody(event, (body) => todoInsertSchema.parse({ ...(body as object), organizationId }));

  const todo = await todoService.create(body);

  return todo;
});
