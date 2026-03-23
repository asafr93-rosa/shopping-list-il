import { useState } from 'react'
import toast from 'react-hot-toast'
import type { SearchResult } from '../../lib/types'
import { formatPrice } from '../../lib/formatters'
import { useShoppingStore } from '../../store/useShoppingStore'
import StoreIcon from './StoreIcon'

interface Props {
  result: SearchResult
  rank: number
  query: string
}

export default function ResultCard({ result, rank, query }: Props) {
  const [saved, setSaved] = useState(false)
  const [imgError, setImgError] = useState(false)
  const addItem = useShoppingStore((s) => s.addItem)
  const isBestDeal = rank === 1

  function handleSave() {
    addItem(query, result)
    setSaved(true)
    toast.success('Saved to list')
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div
      className="rounded-2xl p-4 border transition-all"
      style={{
        background: isBestDeal ? 'rgba(0, 212, 170, 0.06)' : '#161B22',
        borderColor: isBestDeal ? 'rgba(0, 212, 170, 0.3)' : '#30363D',
        boxShadow: isBestDeal ? '0 0 0 1px rgba(0, 212, 170, 0.15)' : 'none',
      }}
    >
      {isBestDeal && (
        <div
          className="flex items-center gap-1.5 text-xs font-semibold mb-3 animate-slide-down"
          style={{ color: '#00D4AA' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          Best Deal
        </div>
      )}

      <div className="flex gap-3">
        {/* Product image */}
        <div
          className="shrink-0 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ width: 72, height: 72, background: '#0D1117' }}
        >
          {result.imageUrl && !imgError ? (
            <img
              src={result.imageUrl}
              alt={result.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-contain p-1"
            />
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#484F58" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="m9 9 6 6m0-6-6 6" />
            </svg>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <StoreIcon store={result.store} size="sm" />
            <span className="text-xs font-medium" style={{ color: '#484F58' }}>
              #{rank}
            </span>
          </div>

          <p
            className="text-sm font-medium leading-snug line-clamp-2 mb-2"
            style={{ color: '#E6EDF3' }}
          >
            {result.name}
          </p>

          <p className="font-bold" style={{ color: isBestDeal ? '#00D4AA' : '#E6EDF3', fontSize: '22px', lineHeight: 1 }}>
            {formatPrice(result.price)}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 mt-3">
        <a
          href={result.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: '#1C2333',
            color: '#E6EDF3',
            padding: '10px',
            minHeight: '44px',
            border: '1px solid #30363D',
          }}
        >
          View Deal
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>

        <button
          onClick={handleSave}
          className="flex items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
          style={{
            background: saved ? 'rgba(0, 212, 170, 0.15)' : '#1C2333',
            color: saved ? '#00D4AA' : '#8B949E',
            padding: '10px 16px',
            minHeight: '44px',
            border: `1px solid ${saved ? 'rgba(0, 212, 170, 0.3)' : '#30363D'}`,
          }}
        >
          {saved ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Saved
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
              </svg>
              Save
            </>
          )}
        </button>
      </div>
    </div>
  )
}
