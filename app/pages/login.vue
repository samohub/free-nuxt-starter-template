<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent, AuthFormField } from "@nuxt/ui";
import { authClient } from "~~/lib/auth-client";

definePageMeta({
  layout: "auth"
});

const { data: session, error: sessionError } = await authClient.useSession(useFetch);
if (sessionError.value) {
  console.error("Session Error", sessionError.value);
}

const toast = useToast();
const router = useRouter();

const fields: AuthFormField[] = [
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
    name: "remember",
    label: "Remember me",
    type: "checkbox"
  }
];

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional()
});

type Schema = z.output<typeof schema>;

const loading = ref(false);
const error = ref<string | null>(null);

async function onSubmit(payload: FormSubmitEvent<Schema>) {
  loading.value = true;
  error.value = null;

  try {
    const result = await authClient.signIn.email({
      email: payload.data.email,
      password: payload.data.password,
      rememberMe: payload.data.remember || true
    });

    if (result.error) {
      error.value = result.error.message || "Failed to sign in";
      toast.add({
        title: "Error",
        description: error.value || "Failed to sign in",
        color: "error"
      });
    } else {
      toast.add({
        title: "Success",
        description: "Successfully signed in!",
        color: "success"
      });
      console.log("Session", session.value);

      // external true is needed to force a full page reload, otherwise the middleware has useFetch cached
      await navigateTo("/", { external: true });
    }
  } catch (err: any) {
    error.value = err.message || "An unexpected error occurred";
    toast.add({
      title: "Error",
      description: error.value || "An unexpected error occurred",
      color: "error"
    });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen p-4">
    {{ session?.user?.email || "no signup" }}
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        :fields="fields"
        title="Welcome back!"
        description="Enter your credentials to access your account."
        icon="i-lucide-lock"
        :loading="loading"
        :submit="{ label: 'Sign in', block: true }"
        @submit="onSubmit"
      >
        <template #description>
          <div class="mt-1 text-base text-pretty text-muted">
            Don't have an account?
            <ULink to="/signup" class="text-primary font-medium">Sign up</ULink>.
          </div>
        </template>
        <template #validation v-if="error">
          <UAlert color="error" icon="i-lucide-alert-circle" :title="error" />
        </template>
      </UAuthForm>
    </UPageCard>
  </div>
</template>
