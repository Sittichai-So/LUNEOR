// Image-free list of scent ids, safe to import from server routes (sitemap).
// Every entry in app/data/scents.ts must use one of these ids.
export const SCENT_IDS = ['cafe', 'cotton', 'fruity', 'mahanakorn', 'vanilla'] as const

export type ScentId = (typeof SCENT_IDS)[number]
