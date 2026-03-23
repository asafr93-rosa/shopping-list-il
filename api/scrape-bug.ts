import * as cheerio from 'cheerio'
import type { SearchResult } from '../src/lib/types'

function parsePrice(text: string): number | null {
  const cleaned = text.replace(/[^\d]/g, '')
  const n = parseInt(cleaned, 10)
  return n > 10 ? n : null
}

export async function scrapeBug(query: string): Promise<SearchResult[]> {
  try {
    const url = `https://www.bug.co.il/?s=${encodeURIComponent(query)}`
    const res = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'he-IL,he;q=0.9',
        Accept: 'text/html,application/xhtml+xml',
        Referer: 'https://www.bug.co.il/',
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!res.ok) return []

    const html = await res.text()
    const $ = cheerio.load(html)
    const results: SearchResult[] = []

    // WooCommerce standard selectors
    const cardSel = '.products .product, ul.products li.product, .product-grid .product'

    $(cardSel).each((_, el) => {
      const titleEl = $(el)
        .find('.woocommerce-loop-product__title, h2.product-title, .product-name')
        .first()
      const name = titleEl.text().trim()
      if (!name) return

      const linkEl = $(el).find('a.woocommerce-LoopProduct-link, a.product-link, .product-title a').first()
      const href = linkEl.attr('href') ?? $(el).find('a').first().attr('href') ?? ''
      const productUrl = href.startsWith('http') ? href : `https://www.bug.co.il${href}`

      const priceText = $(el).find('.price .amount, .price ins .amount, .woocommerce-Price-amount').first().text()
      const price = parsePrice(priceText)
      if (!price) return

      const imgSrc = $(el).find('img').first().attr('src') ?? ''

      results.push({
        id: `bug-${Buffer.from(productUrl).toString('base64').slice(0, 12)}`,
        name,
        price,
        store: 'bug',
        url: productUrl,
        imageUrl: imgSrc,
        fetchedAt: new Date().toISOString(),
      })
    })

    return results.slice(0, 20)
  } catch {
    return []
  }
}
