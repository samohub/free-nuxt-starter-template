<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent, AuthFormField } from "@nuxt/ui";
import { authClient } from "~~/lib/auth-client";

definePageMeta({
  layout: "auth"
});

const toast = useToast();
const router = useRouter();

const fields: AuthFormField[] = [
  {
    name: "name",
    type: "text",
    label: "Name",
    placeholder: "Enter your name",
    required: true
  },
  {
    name: "email",
    type: "email",
    label: "Email",
    placeholder: "Enter your email",
    required: true
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter your password",
    required: true
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm your password",
    required: true
  }
];

const schema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"]
  });

type Schema = z.output<typeof schema>;

const loading = ref(false);
const error = ref<string | null>(null);

async function onSubmit(payload: FormSubmitEvent<Schema>) {
  loading.value = true;
  error.value = null;

  const { data, error: fetchError } = await useFetch("/api/auth/signup", {
    method: "POST",
    body: {
      email: payload.data.email,
      password: payload.data.password,
      name: payload.data.name
    }
  });

  if (fetchError.value) {
    error.value = fetchError.value.message || "Failed to sign up";
    toast.add({
      title: "Error",
      description: error.value || "Failed to sign up",
      color: "error"
    });
    return;
  }
  toast.add({
    title: "Success",
    description: "Account created successfully!",
    color: "success"
  });
  await navigateTo("/");
}
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen p-4">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        :fields="fields"
        title="Create an account"
        description="Sign up to get started."
        icon="i-lucide-user-plus"
        :loading="loading"
        :submit="{ label: 'Sign up', block: true }"
        @submit="onSubmit"
      >
        <template #description>
          <div class="mt-1 text-base text-pretty text-muted">
            Already have an account?
            <ULink to="/login" class="text-primary font-medium">Sign in</ULink>.
          </div>
        </template>
        <template #validation v-if="error">
          <UAlert color="error" icon="i-lucide-alert-circle" :title="error" />
        </template>
      </UAuthForm>
    </UPageCard>
  </div>
</template>
