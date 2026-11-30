import { SCENT_IDS } from '../../shared/scent-ids'

export default defineEventHandler((event) => {
  const configured = useRuntimeConfig(event).public.siteUrl as string
  const base = (configured || getRequestURL(event).origin).replace(/\/$/, '')

  const pages = [
    { loc: `${base}/`, priority: '1.0' },
    ...SCENT_IDS.map((id) => ({ loc: `${base}/scent/${id}`, priority: '0.8' }))
  ]

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages.map((p) => `  <url><loc>${p.loc}</loc><priority>${p.priority}</priority></url>`).join('\n') +
    '\n</urlset>\n'

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return body
})
