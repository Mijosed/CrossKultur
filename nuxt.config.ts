// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt'
  ],
  runtimeConfig: {
    // Variables privées (accessibles seulement côté serveur)
    adminPin: process.env.ADMIN_PIN || '0192',
    resendApiKey: process.env.RESEND_API_KEY,
    // Base de données : CROSS_URL pour Vercel, DATABASE_URL pour local
    databaseUrl: process.env.CROSS_URL || process.env.DATABASE_URL,
    // Variables publiques (accessibles côté client avec NUXT_PUBLIC_ prefix)  
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
    }
  },
  googleFonts: {
    families: {
      'Inter': [400, 500, 600, 700],
      'Space Grotesk': [500, 600, 700]
    },
    display: 'swap'
  },
  app: {
    head: {
      title: 'Cross Kultur - Association Pop culture & Événements',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Cross Kultur organise des événements inspirés de situations et univers présents dans la pop culture, transposés dans la réalité.' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=2' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon.png?v=2' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=2' }
      ]
    }
  }
})
