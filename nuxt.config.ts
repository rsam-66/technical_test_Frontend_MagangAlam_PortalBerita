// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  pages: true,
  css: ['../assets/css/main.css'],
  imports: {
    dirs: ['../composables'],
  },
  components: {
    dirs: ['../components'],
  },
})