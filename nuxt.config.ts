// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-12-04",
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiEndpoint: process.env.NUXT_SITE_URL
    }
  },
  nitro: {
    preset: "",
    cloudflare: {
      deployConfig: true,
      nodeCompat: true
    },
    experimental: {
      tasks: true,
      asyncContext: true
    }
  },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/ui", "@nuxt/hints"]
  // vite: {
  //   server: {
  //     allowedHosts: [process.env.TUNNEL!]
  //   }
  // }
});
