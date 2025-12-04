import type { useFetch as _useFetch } from "nuxt/app";

export const useAPI: typeof _useFetch = (request, opts) => {
  return useFetch(request, {
    ...opts,
    $fetch: useNuxtApp().$api
  });
};
