<script setup lang="ts">
import { LINE_URL, SHOP_URL } from '~/data/site'

const siteUrl = useSiteUrl()

useHead({
  script: [
    {
      key: 'website-ld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'LUNEOR Car Perfume',
        alternateName: 'ลูเนออร์ น้ำหอมรถยนต์',
        url: `${siteUrl}/`,
        inLanguage: ['th', 'en']
      })
    },
    {
      key: 'org-ld',
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'LUNEOR',
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon.png`,
        sameAs: [SHOP_URL, LINE_URL].filter(Boolean),
        alternateName: 'ลูเนออร์',
        description:
          'LUNEOR Car Perfume — handcrafted hanging car fragrances in five signature scents. ผลิตโดย บริษัท เอสเท่แคร์ คอสเมซูทิคอล แอนด์ ซัพพลีเมนทารี่ จำกัด',
        image: `${siteUrl}/og-image.jpg`,
        telephone: '+66-80-332-9728',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '76/3 หมู่ที่ 2 ตำบลโมถ่าย',
          addressLocality: 'ไชยา',
          addressRegion: 'สุราษฎร์ธานี',
          postalCode: '84110',
          addressCountry: 'TH'
        }
      })
    }
  ]
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator color="var(--gold)" :height="2" />
    <AppHeader />
    <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
    <AppFooter />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.45s var(--ease);
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>
