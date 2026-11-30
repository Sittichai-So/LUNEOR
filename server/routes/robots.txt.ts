export default defineEventHandler((event) => {
  const configured = useRuntimeConfig(event).public.siteUrl as string
  const base = (configured || getRequestURL(event).origin).replace(/\/$/, '')

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `User-Agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`
})
