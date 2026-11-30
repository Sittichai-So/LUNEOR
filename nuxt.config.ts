export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: { port: 3005 },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Production domain, e.g. https://luneor.co — set via NUXT_PUBLIC_SITE_URL
      siteUrl: ''
    }
  },
  app: {
    head: {
      title: 'LUNEOR น้ำหอมรถยนต์ | Luxury Car Perfume',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0c0a08' },
        { property: 'og:site_name', content: 'LUNEOR Car Perfume' },
        { property: 'og:locale', content: 'th_TH' },
        { property: 'og:locale:alternate', content: 'en_US' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&family=IBM+Plex+Sans+Thai+Looped:wght@300;400;500&family=Noto+Serif+Thai:wght@400;500&display=swap'
        }
      ],
      noscript: [
        { innerHTML: '<style>[data-reveal]{opacity:1 !important;transform:none !important}</style>' }
      ]
    }
  }
})
