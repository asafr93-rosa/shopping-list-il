import * as cheerio from 'cheerio'
import type { SearchResult } from '../src/lib/types'

function parsePrice(text: string): number | null {
  const cleaned = text.replace(/[^\d]/g, '')
  const n = parseInt(cleaned, 10)
  return n > 10 ? n : null
}

export async function scrapeKsp(query: string): Promise<SearchResult[]> {
  // Strategy A: JSON API
  try {
    const apiUrl = `https://ksp.co.il/web/api/manufacturer/?keyword=${encodeURIComponent(query)}`
    const apiRes = await fetch(apiUrl, {
      headers: {
        Accept: 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        Referer: 'https://ksp.co.il/',
      },
      signal: AbortSignal.timeout(6000),
    })

    if (apiRes.ok) {
      const data = (await apiRes.json()) as {
        data?: Array<{ id?: string; name?: string; price?: number | string; img?: string; url?: string }>
      }
      if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
        const mapped: SearchResult[] = []
        for (const item of data.data.slice(0, 20)) {
          const price =
            typeof item.price === 'number'
              ? item.price
              : parsePrice(String(item.price ?? ''))
          if (!price || !item.name) continue
          const url = item.url
            ? item.url.startsWith('http')
              ? item.url
              : `https://ksp.co.il${item.url}`
            : 'https://ksp.co.il'
          mapped.push({
            id: `ksp-${String(item.id ?? item.name).slice(0, 20)}`,
            name: item.name,
            price,
            store: 'ksp',
            url,
            imageUrl: item.img ?? '',
            fetchedAt: new Date().toISOString(),
          })
        }
        return mapped
      }
    }
  } catch {
    // fall through to HTML strategy
  }

  // Strategy B: HTML scraping
  try {
    const htmlUrl = `https://ksp.co.il/web/cat/?keyword=${encodeURIComponent(query)}`
    const htmlRes = await fetch(htmlUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'he-IL,he;q=0.9',
        Accept: 'text/html,application/xhtml+xml',
        Referer: 'https://ksp.co.il/',
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!htmlRes.ok) return []

    const html = await htmlRes.text()
    const $ = cheerio.load(html)
    const results: SearchResult[] = []

    // Try multiple selector patterns
    const cardSelectors = ['.items-list .item', '.products-list .item', '.product-item', '.type-product']
    let found = false

    for (const sel of cardSelectors) {
      if ($(sel).length > 0) {
        $(sel).each((_, el) => {
          const nameEl = $(el).find('.name a, h3 a, .product-title a').first()
          const name = nameEl.text().trim()
          if (!name) return

          const href = nameEl.attr('href') ?? ''
          const url = href.startsWith('http') ? href : `https://ksp.co.il${href}`

          const priceText = $(el).find('.price').first().text()
          const price = parsePrice(priceText)
          if (!price) return

          const imgSrc = $(el).find('img').first().attr('src') ?? ''

          results.push({
            id: `ksp-${Buffer.from(url).toString('base64').slice(0, 12)}`,
            name,
            price,
            store: 'ksp',
            url,
            imageUrl: imgSrc,
            fetchedAt: new Date().toISOString(),
          })
        })
        found = true
        break
      }
    }

    if (!found) return []
    return results.slice(0, 20)
  } catch {
    return []
  }
}
