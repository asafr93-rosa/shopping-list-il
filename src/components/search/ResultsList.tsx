import type { SearchResult, StoreName } from '../../lib/types'
import { formatStoreName } from '../../lib/formatters'
import ResultCard from './ResultCard'

interface Props {
  results: SearchResult[]
  query: string
  storeErrors: StoreName[]
}

export default function ResultsList({ results, query, storeErrors }: Props) {
  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#484F58" strokeWidth="1.5">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <p className="text-sm font-medium" style={{ color: '#8B949E' }}>No results found</p>
        <p className="text-xs text-center" style={{ color: '#484F58', maxWidth: 240 }}>
          Try a different search term or check your spelling
        </p>
      </div>
    )
  }

  // Unique stores in results
  const stores = [...new Set(results.map((r) => r.store))]

  return (
    <div>
      {/* Summary bar */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm" style={{ color: '#8B949E' }}>
          <span className="font-semibold" style={{ color: '#E6EDF3' }}>{results.length}</span>{' '}
          results from{' '}
          {stores.map((s, i) => (
            <span key={s}>
              <span style={{ color: '#E6EDF3' }}>{formatStoreName(s)}</span>
              {i < stores.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>
        {storeErrors.length > 0 && (
          <span className="text-xs rounded-lg px-2 py-1" style={{ background: 'rgba(248, 81, 73, 0.1)', color: '#F85149' }}>
            {storeErrors.map(formatStoreName).join(', ')} unavailable
          </span>
        )}
      </div>

      {/* Results */}
      <div className="flex flex-col gap-3">
        {results.map((result, i) => (
          <div
            key={result.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <ResultCard result={result} rank={i + 1} query={query} />
          </div>
        ))}
      </div>
    </div>
  )
}
