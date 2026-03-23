import type { VercelRequest, VercelResponse } from '@vercel/node'
import type { SearchResult } from '../src/lib/types'

interface SerpApiItem {
  title?: string
  price?: string
  source?: string
  link?: string
  thumbnail?: string
  product_id?: string
}

interface SerpApiResponse {
  shopping_results?: SerpApiItem[]
  error?: string
}

function parsePrice(raw: string): number | null {
  const cleaned = raw.replace(/[^\d.]/g, '')
  const n = parseFloat(cleaned)
  return n > 0 ? n : null
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const q = String(req.query['q'] ?? '').trim()
  if (!q) {
    return res.status(400).json({ error: 'Missing query parameter q' })
  }

  const key = process.env['SERPAPI_KEY']
  if (!key) {
    return res.status(500).json({
      error:
        'SERPAPI_KEY is not configured. Add it to .env (local) or Vercel dashboard (production). Get a free key at serpapi.com',
    })
  }

  try {
    const url = new URL('https://serpapi.com/search.json')
    url.searchParams.set('engine', 'google_shopping')
    url.searchParams.set('q', q)
    url.searchParams.set('gl', 'il')
    url.searchParams.set('hl', 'he')
    url.searchParams.set('api_key', key)

    const serpRes = await fetch(url.toString(), { signal: AbortSignal.timeout(12000) })
    const data = (await serpRes.json()) as SerpApiResponse

    if (data.error) {
      return res.status(502).json({ error: `SerpAPI: ${data.error}` })
    }

    const results: SearchResult[] = []
    for (const item of data.shopping_results ?? []) {
      if (!item.title || !item.price) continue
      const price = parsePrice(item.price)
      if (!price) continue
      results.push({
        id: `serp-${item.product_id ?? Buffer.from(item.link ?? item.title).toString('base64').slice(0, 12)}`,
        name: item.title,
        price,
        store: item.source ?? 'Unknown',
        url: item.link ?? '',
        imageUrl: item.thumbnail ?? '',
        fetchedAt: new Date().toISOString(),
      })
    }

    results.sort((a, b) => a.price - b.price)

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60')
    res.setHeader('Access-Control-Allow-Origin', '*')
    return res.json({
      results,
      query: q,
      fetchedAt: new Date().toISOString(),
      storeErrors: [],
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return res.status(500).json({ error: `Search failed: ${message}` })
  }
}
