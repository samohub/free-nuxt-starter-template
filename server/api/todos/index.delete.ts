import { todoService } from "~~/server/utils/services/todo.service";

export default defineEventHandler(async (event) => {
  const organizationId = await getOrganizationId(event);
  const body = await readValidatedBody(event, (body) => todoUpdateSchema.parse(body));

  if (!body.id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Todo id is required"
    });
  }

  const todo = await todoService.delete(body.id, organizationId);

  return todo;
});
