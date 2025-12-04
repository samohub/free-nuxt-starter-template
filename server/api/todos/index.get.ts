import { todoService } from "~~/server/utils/services/todo.service";

export default defineEventHandler(async (event) => {
  const organizationId = await getOrganizationId(event);
  const todos = await todoService.findAll(organizationId);
  return todos;
});
