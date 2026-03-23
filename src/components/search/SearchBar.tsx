import { useState, useRef, useEffect } from 'react'

interface Props {
  onSearch: (query: string) => void
  loading: boolean
  compact?: boolean
  initialQuery?: string
}

const PLACEHOLDERS = [
  '65" 4K Smart TV...',
  'iPhone 16 Pro...',
  'Sony WH-1000XM5...',
  'MacBook Air M3...',
  'Samsung Galaxy S25...',
  'iPad Pro 13"...',
]

export default function SearchBar({ onSearch, loading, compact = false, initialQuery = '' }: Props) {
  const [query, setQuery] = useState(initialQuery)
  const [focused, setFocused] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (compact) return
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length)
    }, 2800)
    return () => clearInterval(id)
  }, [compact])

  // Sync if initialQuery changes (e.g. new search from parent)
  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q && !loading) onSearch(q)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className="flex items-center rounded-2xl border transition-all"
        style={{
          background: '#161B22',
          borderColor: focused ? 'rgba(0, 212, 170, 0.5)' : '#30363D',
          boxShadow: focused
            ? '0 0 0 3px rgba(0, 212, 170, 0.1)'
            : compact
            ? 'none'
            : '0 0 0 1px #30363D, 0 4px 24px rgba(0,0,0,0.4)',
        }}
      >
        {/* Search icon */}
        <div className="pl-4 shrink-0" style={{ color: focused ? '#00D4AA' : '#8B949E', transition: 'color 0.2s' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={compact ? 'Search for anything...' : PLACEHOLDERS[placeholderIdx]}
          className="flex-1 bg-transparent border-none outline-none font-medium placeholder:font-normal placeholder:text-[#484F58]"
          style={{
            padding: compact ? '12px 12px' : '16px 12px',
            fontSize: compact ? '15px' : '17px',
            color: '#E6EDF3',
          }}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />

        <button
          type="submit"
          disabled={!query.trim() || loading}
          className="shrink-0 m-1.5 rounded-xl font-semibold text-sm transition-all active:scale-95 disabled:opacity-40"
          style={{
            background: '#00D4AA',
            color: '#0D1117',
            padding: '10px 20px',
            minHeight: '44px',
            minWidth: '44px',
          }}
        >
          {loading ? (
            <svg className="animate-spin mx-auto" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : (
            <span>Search</span>
          )}
        </button>
      </div>
    </form>
  )
}
