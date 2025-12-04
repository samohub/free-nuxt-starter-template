import { todoService } from "~~/server/utils/services/todo.service";
import { todoUpdateSchema } from "~~/shared/utils/zodSchemas";

export default defineEventHandler(async (event) => {
  const organizationId = await getOrganizationId(event);
  const body = await readValidatedBody(event, (body) => todoUpdateSchema.parse(body));

  if (!body.id) {
    throw createError({
      statusCode: 400,
      statusMessage: "Todo id is required"
    });
  }

  const todo = await todoService.update(body.id, organizationId, {
    title: body.title,
    description: body.description
  });

  if (!todo) {
    throw createError({
      statusCode: 404,
      statusMessage: "Todo not found"
    });
  }

  return todo;
});
