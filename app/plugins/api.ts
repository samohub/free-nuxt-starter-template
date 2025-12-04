import { authClient } from "~~/lib/auth-client";

export default defineNuxtPlugin(async (nuxtApp) => {
  // Get session reactively - await to ensure it's available
  // The session data is still reactive and will update when it changes
  const { data: session } = await authClient.useSession(useFetch);
  const headers = useRequestHeaders(["cookie"]);

  const api = $fetch.create({
    baseURL: `${useRuntimeConfig().public.apiEndpoint}`,
    // Ensure cookies are sent with requests (better-auth uses HTTP-only cookies)
    credentials: "include",
    onRequest({ request, options, error }) {
      options.headers = {
        ...options.headers,
        ...headers
      };
    },
    async onResponseError({ response }) {
      if (response.status === 401) {
        // Check the reactive session value - if user exists, don't redirect
        // This prevents redirect loops on hard refresh when session is still loading
        // The session might not be loaded yet when the first API call is made
        if (!session.value?.user) {
          const route = useRoute();
          const publicRoutes = ["/login", "/signup"];
          const isPublicRoute = publicRoutes.some((r) => route.path.startsWith(r));

          // Only redirect if we're not on a public route and user is not authenticated
          if (!isPublicRoute) {
            await nuxtApp.runWithContext(() => navigateTo("/login"));
          }
        }
        // If session.value?.user exists, the 401 might be temporary (session loading)
        // Let the middleware handle it on next navigation
      }
    }
  });

  // Expose to useNuxtApp().$api
  return {
    provide: {
      api
    }
  };
});
