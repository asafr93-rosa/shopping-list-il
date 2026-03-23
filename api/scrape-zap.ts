import * as cheerio from 'cheerio'
import type { SearchResult } from '../src/lib/types'

function parseMinPrice(text: string): number | null {
  const nums = text.match(/[\d,]+/g)
  if (!nums) return null
  const vals = nums
    .map((n) => parseInt(n.replace(/,/g, ''), 10))
    .filter((n) => n > 10)
  return vals.length ? Math.min(...vals) : null
}

export async function scrapeZap(query: string): Promise<SearchResult[]> {
  try {
    const url = `https://www.zap.co.il/search.aspx?keyword=${encodeURIComponent(query)}`
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'he-IL,he;q=0.9,en-US;q=0.8,en;q=0.7',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        Referer: 'https://www.zap.co.il/',
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!res.ok) return []

    const html = await res.text()
    const $ = cheerio.load(html)
    const results: SearchResult[] = []

    $('.MartefItem').each((_, el) => {
      const nameAnchor = $(el).find('a[href*="model.aspx"]').first()
      const name = nameAnchor.text().trim()
      if (!name) return

      const href = nameAnchor.attr('href') ?? ''
      const productUrl = href.startsWith('http')
        ? href
        : `https://www.zap.co.il${href}`

      const priceText = $(el).find('.MartefItemInfo').text()
      const price = parseMinPrice(priceText)
      if (!price) return

      const imgSrc = $(el).find('.MartefItemPic img').attr('src') ?? ''
      const imageUrl = imgSrc.startsWith('//')
        ? `https:${imgSrc}`
        : imgSrc.startsWith('http')
        ? imgSrc
        : imgSrc
        ? `https://www.zap.co.il${imgSrc}`
        : ''

      results.push({
        id: `zap-${Buffer.from(productUrl).toString('base64').slice(0, 12)}`,
        name,
        price,
        store: 'zap',
        url: productUrl,
        imageUrl,
        fetchedAt: new Date().toISOString(),
      })
    })

    return results.slice(0, 20)
  } catch {
    return []
  }
}
