export type StoreName = 'zap' | 'ksp' | 'bug'

export interface SearchResult {
  id: string
  name: string
  price: number
  store: StoreName
  url: string
  imageUrl: string
  fetchedAt: string
}

export interface SavedItem {
  id: string
  query: string
  note: string
  bestResult: SearchResult | null
  addedAt: string
}

export interface SearchResponse {
  results: SearchResult[]
  query: string
  fetchedAt: string
  storeErrors: StoreName[]
}
