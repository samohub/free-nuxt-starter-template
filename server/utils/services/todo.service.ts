import { todoRepository, type NewTodo, type Todo } from "../repository/todo.repository";

export const todoService = {
  async create(data: NewTodo): Promise<Todo> {
    return todoRepository.create(data);
  },

  async findAll(organizationId: string): Promise<Todo[]> {
    return todoRepository.findAll(organizationId);
  },

  async findById(id: number, organizationId: string): Promise<Todo | undefined> {
    return todoRepository.findById(id, organizationId);
  },

  async update(id: number, organizationId: string, data: Partial<NewTodo>): Promise<Todo | undefined> {
    return todoRepository.update(id, organizationId, data);
  },

  async delete(id: number, organizationId: string): Promise<boolean> {
    return todoRepository.delete(id, organizationId);
  }
};
