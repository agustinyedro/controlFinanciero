// import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: 'src/',
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: false, // Importante: Desactivar SSR para Capacitor
  app: {
    baseURL: "./", // Relative paths for filesystem routing in Capacitor
    buildAssetsDir: "/_nuxt/",
    head: {
      title: "EcoTrack - Your Personal Finance Companion",
      meta: [
        { charset: "utf-8" },
        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
        },
        {
          name: "description",
          content:
            "Take control of your finances with EcoTrack. Track expenses, manage accounts, and gain insights to achieve your financial goals.",
        },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
        },
      ],
    },
  },
  nitro: {
    output: {
      publicDir: ".output/public", // Ensure correct output
    },
  },
  css: ["~/assets/css/main.css"],
  // vite: {
  //   plugins: [tailwindcss()],
  // },
  vite: {
    build: {
      minify: false
    }
  },

  modules: [
    //'@nuxt/content',
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/test-utils",
    "@nuxt/ui",
    "@pinia/nuxt",
    "@nuxtjs/supabase",
  ],
  pinia: {
    storesDirs: ['./src/stores/**'],
  },
  supabase: {
    redirect: false
  },
  colorMode: {
    preference: 'light-default',
    dataValue: 'theme', // Update data-theme attribute
    classSuffix: '',
    storageKey: 'app-theme'
  }
});
