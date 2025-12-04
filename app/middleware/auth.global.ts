import { authClient } from "~~/lib/auth-client";

/**
 * Global authentication middleware
 * Handles route protection and authentication state
 */
export default defineNuxtRouteMiddleware(async (to, from) => {
  // Public routes that don't require authentication
  const publicRoutes = ["/login", "/signup"];

  // Auth routes that authenticated users shouldn't access
  const authRoutes = ["/login", "/signup"];

  // Check if the current route is public
  const isPublicRoute = publicRoutes.some((route) => to.path.startsWith(route));
  const isAuthRoute = authRoutes.some((route) => to.path.startsWith(route));

  try {
    // Get the current session
    const { data: session } = await authClient.useSession(useFetch);
    // If user is authenticated
    if (session?.value?.user) {
      // Redirect authenticated users away from auth pages to home
      if (isAuthRoute) {
        return navigateTo("/");
      }
      // Allow access to protected routes - explicitly return undefined to stay on current route
      // Do NOT redirect - this fixes the hard refresh issue
      return;
    }

    // If user is not authenticated and trying to access a protected route
    if (!isPublicRoute) {
      // Store the intended destination to redirect after login
      const redirectTo = to.fullPath !== "/" ? to.fullPath : undefined;

      return navigateTo({
        path: "/login",
        query: redirectTo ? { redirect: redirectTo } : undefined
      });
    }

    // Allow access to public routes
    return;
  } catch (error) {
    console.error("Auth middleware error:", error);

    // On error, redirect to login for protected routes
    if (!isPublicRoute) {
      return navigateTo("/login");
    }
  }
});
