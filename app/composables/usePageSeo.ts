interface PageSeo {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  type?: 'website' | 'product'
}

/** Base URL for canonical/OG links: NUXT_PUBLIC_SITE_URL when set, else the current request origin. */
export function useSiteUrl() {
  const configured = useRuntimeConfig().public.siteUrl as string
  const base = configured || useRequestURL().origin
  return base.replace(/\/$/, '')
}

export function toAbsoluteUrl(base: string, path: string) {
  return /^https?:\/\//.test(path) ? path : `${base}${path.startsWith('/') ? '' : '/'}${path}`
}

export function usePageSeo(input: MaybeRefOrGetter<PageSeo>) {
  const base = useSiteUrl()
  const seo = computed(() => toValue(input))
  const url = computed(() => toAbsoluteUrl(base, seo.value.path))
  const image = computed(() => toAbsoluteUrl(base, seo.value.image ?? '/og-image.jpg'))
  const isDefaultImage = computed(() => !seo.value.image)

  useHead({
    link: [{ rel: 'canonical', href: url }]
  })

  useSeoMeta({
    title: () => seo.value.title,
    description: () => seo.value.description,
    ogType: () => (seo.value.type === 'product' ? 'product' : 'website'),
    ogTitle: () => seo.value.title,
    ogDescription: () => seo.value.description,
    ogUrl: url,
    ogImage: image,
    ogImageAlt: () => seo.value.imageAlt ?? 'LUNEOR Car Perfume',
    ogImageWidth: () => seo.value.imageWidth ?? (isDefaultImage.value ? 1200 : undefined),
    ogImageHeight: () => seo.value.imageHeight ?? (isDefaultImage.value ? 630 : undefined),
    twitterCard: 'summary_large_image',
    twitterTitle: () => seo.value.title,
    twitterDescription: () => seo.value.description,
    twitterImage: image
  })

  return { url, image }
}
