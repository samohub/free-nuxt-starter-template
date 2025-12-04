<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";
import { authClient } from "~~/lib/auth-client";

const router = useRouter();
const toast = useToast();

async function handleLogout() {
  try {
    await authClient.signOut();
    toast.add({
      title: "Success",
      description: "Successfully signed out!",
      color: "success"
    });
    await router.push("/login");
  } catch (error: any) {
    toast.add({
      title: "Error",
      description: error.message || "Failed to sign out",
      color: "error"
    });
  }
}

const items: NavigationMenuItem[][] = [
  [
    {
      label: "Statistics",
      icon: "i-lucide-bar-chart",
      to: "/"
    }
  ],
  [
    {
      label: "Feedback",
      icon: "i-lucide-message-circle",
      to: "https://github.com/nuxt-ui-templates/dashboard",
      target: "_blank"
    },
    {
      label: "Help & Support",
      icon: "i-lucide-info",
      to: "https://github.com/nuxt/ui",
      target: "_blank"
    }
  ]
];
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar collapsible resizable :ui="{ footer: 'border-t border-default' }">
      <template #header="{ collapsed }">
        <div class="text-2xl font-bold">App name</div>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu :collapsed="collapsed" :items="items[0]" orientation="vertical" />

        <UNavigationMenu :collapsed="collapsed" :items="items[1]" orientation="vertical" class="mt-auto" />
      </template>
    </UDashboardSidebar>

    <div class="w-full overflow-y-auto">
      <UDashboardNavbar>
        <template #right>
          <UButton icon="i-lucide-log-out" label="Logout" color="neutral" variant="ghost" @click="handleLogout" />
        </template>
      </UDashboardNavbar>
      <slot />
    </div>
  </UDashboardGroup>
</template>
