<script setup lang="ts">
// Site-wide business info, surfaced as structured data so search engines
// (and messaging apps generating link previews) can read it directly.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'LUNEOR',
        alternateName: 'ลูเนออร์',
        description:
          'LUNEOR Car Perfume — handcrafted hanging car fragrances in five signature scents. ผลิตโดย บริษัท เอสเท่แคร์ คอสเมซูทิคอล แอนด์ ซัพพลีเมนทารี่ จำกัด',
        image: '/og-image.jpg',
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
