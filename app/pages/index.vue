<script setup lang="ts">
import { h, resolveComponent } from "vue";
import type { TableColumn } from "@nuxt/ui";
import type { Row } from "@tanstack/vue-table";
import type { TodoSelectSchema } from "~~/shared/utils/zodSchemas";

// Resolve components for use in table cells
const UButton = resolveComponent("UButton");
const UDropdownMenu = resolveComponent("UDropdownMenu");
const UBadge = resolveComponent("UBadge");

// Toast and overlay for notifications and modals
const toast = useToast();
const overlay = useOverlay();

// Form state for create/edit
const isModalOpen = ref(false);
const isEditing = ref(false);
const editingTodoId = ref<number | null>(null);
const todoForm = reactive({
  title: "",
  description: ""
});

// Delete confirmation state
const isDeleteModalOpen = ref(false);
const deletingTodoId = ref<number | null>(null);
const deletingTodoTitle = ref("");

// Fetch todos using useAPI composable
const {
  data: todos,
  pending: isLoading,
  refresh
} = await useAPI<TodoSelectSchema[]>("/api/todos", {
  default: () => []
});

// Define table columns
const columns: TableColumn<TodoSelectSchema>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => h("span", { class: "font-mono text-muted" }, `#${row.getValue("id")}`)
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => h("span", { class: "font-semibold text-foreground" }, row.getValue("title") as string)
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => {
      const description = row.getValue("description") as string | null;
      return description
        ? h("span", { class: "text-muted truncate max-w-xs block" }, description)
        : h(UBadge, { color: "neutral", variant: "subtle" }, () => "No description");
    }
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt") as string);
      return h(
        "span",
        { class: "text-muted text-sm" },
        date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        })
      );
    }
  },
  {
    id: "actions",
    header: () => h("div", { class: "text-right" }, "Actions"),
    cell: ({ row }) => {
      return h(
        "div",
        { class: "text-right" },
        h(
          UDropdownMenu,
          {
            content: { align: "end" },
            items: getRowActions(row),
            "aria-label": "Todo actions"
          },
          () =>
            h(UButton, {
              icon: "i-lucide-ellipsis-vertical",
              color: "neutral",
              variant: "ghost",
              size: "xs",
              "aria-label": "Todo actions"
            })
        )
      );
    }
  }
];

// Row action items for dropdown
function getRowActions(row: Row<TodoSelectSchema>) {
  return [
    {
      type: "label",
      label: "Actions"
    },
    {
      label: "Edit",
      icon: "i-lucide-pencil",
      onSelect() {
        openEditModal(row.original);
      }
    },
    {
      type: "separator"
    },
    {
      label: "Delete",
      icon: "i-lucide-trash-2",
      color: "error" as const,
      onSelect() {
        openDeleteConfirmation(row.original);
      }
    }
  ];
}

// Open modal for creating a new todo
function openCreateModal() {
  isEditing.value = false;
  editingTodoId.value = null;
  todoForm.title = "";
  todoForm.description = "";
  isModalOpen.value = true;
}

// Open modal for editing an existing todo
function openEditModal(todo: TodoSelectSchema) {
  isEditing.value = true;
  editingTodoId.value = todo.id;
  todoForm.title = todo.title;
  todoForm.description = todo.description || "";
  isModalOpen.value = true;
}

// Open delete confirmation modal
function openDeleteConfirmation(todo: TodoSelectSchema) {
  deletingTodoId.value = todo.id;
  deletingTodoTitle.value = todo.title;
  isDeleteModalOpen.value = true;
}

// Create a new todo
async function createTodo() {
  if (!todoForm.title.trim()) {
    toast.add({
      title: "Validation Error",
      description: "Title is required",
      color: "error",
      icon: "i-lucide-alert-circle"
    });
    return;
  }

  try {
    await useAPI("/api/todos", {
      method: "POST",
      body: {
        title: todoForm.title,
        description: todoForm.description || null
      }
    });

    toast.add({
      title: "Success",
      description: "Todo created successfully!",
      color: "success",
      icon: "i-lucide-check-circle"
    });

    isModalOpen.value = false;
    await refresh();
  } catch (error: any) {
    toast.add({
      title: "Error",
      description: error.data?.message || "Failed to create todo",
      color: "error",
      icon: "i-lucide-alert-circle"
    });
  }
}

// Update an existing todo
async function updateTodo() {
  if (!todoForm.title.trim()) {
    toast.add({
      title: "Validation Error",
      description: "Title is required",
      color: "error",
      icon: "i-lucide-alert-circle"
    });
    return;
  }

  try {
    await useAPI("/api/todos", {
      method: "PUT",
      body: {
        id: editingTodoId.value,
        title: todoForm.title,
        description: todoForm.description || null
      }
    });

    toast.add({
      title: "Success",
      description: "Todo updated successfully!",
      color: "success",
      icon: "i-lucide-check-circle"
    });

    isModalOpen.value = false;
    await refresh();
  } catch (error: any) {
    toast.add({
      title: "Error",
      description: error.data?.message || "Failed to update todo",
      color: "error",
      icon: "i-lucide-alert-circle"
    });
  }
}

// Delete a todo
async function deleteTodo() {
  if (!deletingTodoId.value) return;

  try {
    await useAPI("/api/todos", {
      method: "DELETE",
      body: {
        id: deletingTodoId.value
      }
    });

    toast.add({
      title: "Success",
      description: "Todo deleted successfully!",
      color: "success",
      icon: "i-lucide-check-circle"
    });

    isDeleteModalOpen.value = false;
    deletingTodoId.value = null;
    await refresh();
  } catch (error: any) {
    toast.add({
      title: "Error",
      description: error.data?.message || "Failed to delete todo",
      color: "error",
      icon: "i-lucide-alert-circle"
    });
  }
}

// Handle form submission
function handleSubmit() {
  if (isEditing.value) {
    updateTodo();
  } else {
    createTodo();
  }
}
</script>

<template>
  <div class="p-6 max-w-6xl mx-auto">
    <!-- Header Section -->
    <div class="mb-8">
      <div class="flex items-center justify-between mb-2">
        <div>
          <h1 class="text-3xl font-bold text-foreground">Todo Management</h1>
          <p class="text-muted mt-1">A demo showcasing the Nuxt starter kit capabilities with CRUD operations.</p>
        </div>
        <UButton icon="i-lucide-plus" label="New Todo" color="primary" size="lg" @click="openCreateModal" />
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <UCard
        class="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-950 dark:to-primary-900 border-primary-200 dark:border-primary-800"
      >
        <div class="flex items-center gap-4">
          <div class="p-3 bg-primary-500/10 rounded-xl">
            <UIcon name="i-lucide-list-checks" class="text-primary-500 h-6 w-6" />
          </div>
          <div>
            <p class="text-sm text-muted">Total Todos</p>
            <p class="text-2xl font-bold text-foreground">{{ todos?.length || 0 }}</p>
          </div>
        </div>
      </UCard>

      <UCard
        class="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 border-emerald-200 dark:border-emerald-800"
      >
        <div class="flex items-center gap-4">
          <div class="p-3 bg-emerald-500/10 rounded-xl">
            <UIcon name="i-lucide-database" class="text-emerald-500 h-6 w-6" />
          </div>
          <div>
            <p class="text-sm text-muted">Database</p>
            <p class="text-2xl font-bold text-foreground">PostgreSQL</p>
          </div>
        </div>
      </UCard>

      <UCard
        class="bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-950 dark:to-violet-900 border-violet-200 dark:border-violet-800"
      >
        <div class="flex items-center gap-4">
          <div class="p-3 bg-violet-500/10 rounded-xl">
            <UIcon name="i-lucide-shield-check" class="text-violet-500 h-6 w-6" />
          </div>
          <div>
            <p class="text-sm text-muted">Auth</p>
            <p class="text-2xl font-bold text-foreground">better-auth</p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Table Section -->
    <UCard>
      <template #header>
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-foreground">Your Todos</h2>
          <UButton icon="i-lucide-refresh-cw" color="neutral" variant="ghost" size="xs" :loading="isLoading" @click="refresh" />
        </div>
      </template>

      <UTable
        :data="todos || []"
        :columns="columns"
        :loading="isLoading"
        :ui="{
          base: 'min-w-full',
          tr: 'hover:bg-muted/50 transition-colors',
          td: 'p-4',
          th: 'p-4 font-semibold text-muted'
        }"
      >
        <template #empty>
          <div class="flex flex-col items-center justify-center py-12 text-center">
            <div class="p-4 bg-muted/50 rounded-full mb-4">
              <UIcon name="i-lucide-inbox" class="h-8 w-8 text-muted" />
            </div>
            <h3 class="text-lg font-semibold text-foreground mb-1">No todos yet</h3>
            <p class="text-muted mb-4">Get started by creating your first todo.</p>
            <UButton icon="i-lucide-plus" label="Create Todo" color="primary" @click="openCreateModal" />
          </div>
        </template>
      </UTable>
    </UCard>

    <!-- Create/Edit Modal -->
    <UModal v-model:open="isModalOpen">
      <template #content>
        <UCard>
          <template #header>
            <div class="flex items-center gap-3">
              <div class="p-2 bg-primary-500/10 rounded-lg">
                <UIcon :name="isEditing ? 'i-lucide-pencil' : 'i-lucide-plus'" class="text-primary-500 h-5 w-5" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-foreground">
                  {{ isEditing ? "Edit Todo" : "Create New Todo" }}
                </h3>
                <p class="text-sm text-muted">
                  {{ isEditing ? "Update your todo details" : "Add a new todo to your list" }}
                </p>
              </div>
            </div>
          </template>

          <form @submit.prevent="handleSubmit" class="space-y-4">
            <UFormField label="Title" required>
              <UInput v-model="todoForm.title" placeholder="Enter todo title..." size="lg" icon="i-lucide-type" />
            </UFormField>

            <UFormField label="Description">
              <UTextarea v-model="todoForm.description" placeholder="Enter description (optional)..." :rows="3" />
            </UFormField>
          </form>

          <template #footer>
            <div class="flex justify-end gap-3">
              <UButton label="Cancel" color="neutral" variant="ghost" @click="isModalOpen = false" />
              <UButton
                :label="isEditing ? 'Update Todo' : 'Create Todo'"
                color="primary"
                :icon="isEditing ? 'i-lucide-check' : 'i-lucide-plus'"
                @click="handleSubmit"
              />
            </div>
          </template>
        </UCard>
      </template>
    </UModal>

    <!-- Delete Confirmation Modal -->
    <UModal v-model:open="isDeleteModalOpen">
      <template #content>
        <UCard>
          <template #header>
            <div class="flex items-center gap-3">
              <div class="p-2 bg-error-500/10 rounded-lg">
                <UIcon name="i-lucide-trash-2" class="text-error-500 h-5 w-5" />
              </div>
              <div>
                <h3 class="text-lg font-semibold text-foreground">Delete Todo</h3>
                <p class="text-sm text-muted">This action cannot be undone</p>
              </div>
            </div>
          </template>

          <p class="text-foreground">
            Are you sure you want to delete "<strong>{{ deletingTodoTitle }}</strong
            >"?
          </p>

          <template #footer>
            <div class="flex justify-end gap-3">
              <UButton label="Cancel" color="neutral" variant="ghost" @click="isDeleteModalOpen = false" />
              <UButton label="Delete" color="error" icon="i-lucide-trash-2" @click="deleteTodo" />
            </div>
          </template>
        </UCard>
      </template>
    </UModal>

    <!-- Feature Showcase Section -->
    <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-code-2" class="text-primary-500 h-5 w-5" />
            <h3 class="font-semibold text-foreground">Tech Stack</h3>
          </div>
        </template>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <UBadge color="primary" variant="subtle">Nuxt 4</UBadge>
            <span class="text-sm text-muted">Modern Vue framework</span>
          </div>
          <div class="flex items-center gap-2">
            <UBadge color="success" variant="subtle">Nuxt UI</UBadge>
            <span class="text-sm text-muted">Beautiful components</span>
          </div>
          <div class="flex items-center gap-2">
            <UBadge color="warning" variant="subtle">Drizzle ORM</UBadge>
            <span class="text-sm text-muted">Type-safe database</span>
          </div>
          <div class="flex items-center gap-2">
            <UBadge color="info" variant="subtle">better-auth</UBadge>
            <span class="text-sm text-muted">Authentication</span>
          </div>
        </div>
      </UCard>

      <UCard>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-sparkles" class="text-primary-500 h-5 w-5" />
            <h3 class="font-semibold text-foreground">Features Demonstrated</h3>
          </div>
        </template>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-check" class="text-success-500 h-4 w-4" />
            <span class="text-sm text-muted">CRUD operations with API routes</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-check" class="text-success-500 h-4 w-4" />
            <span class="text-sm text-muted">Nuxt UI Table component</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-check" class="text-success-500 h-4 w-4" />
            <span class="text-sm text-muted">Modal forms with validation</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="i-lucide-check" class="text-success-500 h-4 w-4" />
            <span class="text-sm text-muted">Organization-based data isolation</span>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>
