import Aura from '@primeuix/themes/aura'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4,
  },
  devtools: { enabled: false },

  runtimeConfig: {
    public: {
      PRIMEUI_LICENSE: process.env.NUXT_PUBLIC_PRIMEUI_LICENSE || '',
    },
  },

  app: {
    head: {
      title: 'PharmaGo - ระบบร้านขายยาและบริการเภสัชกรรม ข.ย.1 (Nuxt 3 + PrimeVue)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'แพลตฟอร์มส่งยาและเวชภัณฑ์ด่วน 45 นาที ควบคุมโดยเภสัชกรวิชาชีพตามมาตรฐาน ข.ย.1' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Prompt:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap' }
      ],
    },
  },

  css: [
    'sweetalert2/dist/sweetalert2.min.css',
    'primeicons/primeicons.css',
    '@/assets/main.css',
  ],


  modules: [
    '@primevue/nuxt-module',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  primevue: {
    options: {
      ripple: true,
      inputVariant: 'outlined',
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          darkModeSelector: '.dark',
          cssLayer: false,
        },
      },
    },
  },

  vite: {
    plugins: [
      tailwindcss(),
    ],
    server: {
      fs: {
        strict: false,
      },
    },
  },
})
