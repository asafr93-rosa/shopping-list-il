import { useState } from 'react'
import toast from 'react-hot-toast'
import type { SearchResponse } from '../lib/types'
import SearchBar from '../components/search/SearchBar'
import ResultsList from '../components/search/ResultsList'
import SkeletonCard from '../components/search/SkeletonCard'

type PageState = 'landing' | 'loading' | 'results' | 'error'

export default function SearchPage() {
  const [state, setState] = useState<PageState>('landing')
  const [query, setQuery] = useState('')
  const [response, setResponse] = useState<SearchResponse | null>(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSearch(q: string) {
    setQuery(q)
    setState('loading')
    setResponse(null)
    setErrorMessage('')

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const data = await res.json() as SearchResponse & { error?: string }
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`)
      setResponse(data)
      setState('results')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setErrorMessage(msg)
      setState('error')
      // If it's an API key problem, show the full message
      if (msg.includes('SERPAPI_KEY')) {
        toast.error(msg, { duration: 8000 })
      } else {
        toast.error('Could not fetch prices. Try again.')
      }
    }
  }

  // Landing state
  if (state === 'landing') {
    return (
      <div
        className="flex flex-col items-center justify-center"
        style={{ height: '100%', padding: '24px 20px' }}
      >
        {/* Hero */}
        <div className="flex flex-col items-center gap-4 mb-10 animate-fade-in-up">
          <div
            className="rounded-2xl flex items-center justify-center"
            style={{ width: 64, height: 64, background: 'rgba(0, 212, 170, 0.12)', border: '1px solid rgba(0, 212, 170, 0.25)' }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00D4AA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <div className="text-center">
            <h1 className="font-bold mb-1" style={{ color: '#E6EDF3', fontSize: '28px', letterSpacing: '-0.5px' }}>
              ShopSearch IL
            </h1>
            <p className="text-sm" style={{ color: '#8B949E' }}>
              Find the best prices across Israeli stores
            </p>
          </div>
        </div>

        {/* Search bar */}
        <div className="w-full" style={{ maxWidth: 480 }}>
          <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <SearchBar onSearch={handleSearch} loading={false} />
          </div>
        </div>

        {/* Powered by badge */}
        <div className="flex items-center gap-2 mt-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <span className="text-xs font-medium" style={{ color: '#8B949E' }}>Powered by</span>
          <span
            className="text-xs font-semibold rounded-lg px-2.5 py-1"
            style={{ background: '#161B22', color: '#E6EDF3', border: '1px solid #30363D' }}
          >
            Google Shopping
          </span>
        </div>
      </div>
    )
  }

  // Loading & results states share the same layout
  return (
    <div className="flex flex-col" style={{ height: '100%' }}>
      {/* Sticky search bar */}
      <div
        className="shrink-0 border-b"
        style={{
          padding: '12px 16px',
          background: 'rgba(13, 17, 23, 0.9)',
          backdropFilter: 'blur(8px)',
          borderColor: '#30363D',
        }}
      >
        <SearchBar onSearch={handleSearch} loading={state === 'loading'} compact initialQuery={query} />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '16px' }}>
        {state === 'loading' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="shimmer-bg rounded-lg" style={{ width: 120, height: 18 }} />
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {state === 'results' && response && (
          <ResultsList
            results={response.results}
            query={query}
            storeErrors={response.storeErrors}
          />
        )}

        {state === 'error' && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div
              className="rounded-2xl p-4"
              style={{ background: 'rgba(248, 81, 73, 0.1)', border: '1px solid rgba(248, 81, 73, 0.2)' }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F85149" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div className="text-center px-4">
              <p className="font-semibold mb-2" style={{ color: '#E6EDF3' }}>Search failed</p>
              {errorMessage.includes('SERPAPI_KEY') ? (
                <div
                  className="text-xs rounded-xl text-left"
                  style={{ background: '#161B22', border: '1px solid #30363D', padding: '12px', color: '#8B949E', maxWidth: 320 }}
                >
                  <p className="font-semibold mb-1" style={{ color: '#E6EDF3' }}>API key not configured</p>
                  <p>Add your SerpAPI key to <code style={{ color: '#00D4AA' }}>.env</code>:</p>
                  <p className="mt-1" style={{ color: '#00D4AA', fontFamily: 'monospace' }}>SERPAPI_KEY=your_key</p>
                  <p className="mt-1">Get a free key at <span style={{ color: '#60A5FA' }}>serpapi.com</span></p>
                </div>
              ) : (
                <p className="text-sm" style={{ color: '#8B949E' }}>Could not fetch results. Check your connection.</p>
              )}
            </div>
            <button
              onClick={() => handleSearch(query)}
              className="rounded-xl font-semibold text-sm"
              style={{ background: '#161B22', color: '#E6EDF3', padding: '10px 24px', border: '1px solid #30363D', minHeight: '44px' }}
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
