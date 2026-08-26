// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'LUNEOR — Car Perfume | Scent That Drives Memories',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'LUNEOR Car Perfume — handcrafted hanging car fragrances in five signature scents. Premium quality, long lasting, made for every journey.'
        },
        { name: 'theme-color', content: '#0c0a08' },
        // Open Graph / social share preview
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'LUNEOR Car Perfume' },
        { property: 'og:image', content: '/og-image.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: '/og-image.jpg' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap'
        }
      ],
      // If JavaScript never runs, scroll-reveal elements must not stay stuck
      // at opacity:0 forever — force them visible as a no-JS safety net.
      noscript: [
        { innerHTML: '<style>[data-reveal]{opacity:1 !important;transform:none !important}</style>' }
      ]
    }
  }
})
