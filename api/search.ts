import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { StoreName } from '../src/lib/types'
import { scrapeZap } from './scrape-zap'
import { scrapeKsp } from './scrape-ksp'
import { scrapeBug } from './scrape-bug'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const q = String(req.query['q'] ?? '').trim()
  if (!q) {
    return res.status(400).json({ error: 'Missing query parameter q' })
  }

  const [zapR, kspR, bugR] = await Promise.allSettled([
    scrapeZap(q),
    scrapeKsp(q),
    scrapeBug(q),
  ])

  const storeErrors: StoreName[] = []
  if (zapR.status === 'rejected') storeErrors.push('zap')
  if (kspR.status === 'rejected') storeErrors.push('ksp')
  if (bugR.status === 'rejected') storeErrors.push('bug')

  const results = [
    ...(zapR.status === 'fulfilled' ? zapR.value : []),
    ...(kspR.status === 'fulfilled' ? kspR.value : []),
    ...(bugR.status === 'fulfilled' ? bugR.value : []),
  ].sort((a, b) => a.price - b.price)

  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60')
  res.setHeader('Access-Control-Allow-Origin', '*')
  return res.json({
    results,
    query: q,
    fetchedAt: new Date().toISOString(),
    storeErrors,
  })
}
