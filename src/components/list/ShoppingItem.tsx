import { useState } from 'react'
import type { SavedItem } from '../../lib/types'
import { formatPrice, formatStoreName, formatRelativeTime } from '../../lib/formatters'
import { useShoppingStore } from '../../store/useShoppingStore'
import StoreIcon from '../search/StoreIcon'

interface Props {
  item: SavedItem
}

export default function ShoppingItem({ item }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [note, setNote] = useState(item.note)
  const { removeItem, updateNote } = useShoppingStore()

  function handleDelete() {
    if (confirmDelete) {
      removeItem(item.id)
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  function handleNoteBlur() {
    updateNote(item.id, note)
  }

  return (
    <div
      className="rounded-2xl border overflow-hidden transition-all"
      style={{
        background: '#161B22',
        borderColor: expanded ? 'rgba(0, 212, 170, 0.2)' : '#30363D',
      }}
    >
      {/* Main row */}
      <button
        className="w-full text-left p-4 flex items-start gap-3"
        onClick={() => setExpanded((e) => !e)}
        style={{ minHeight: '44px' }}
      >
        {/* Product image or placeholder */}
        <div
          className="shrink-0 rounded-xl overflow-hidden flex items-center justify-center"
          style={{ width: 52, height: 52, background: '#0D1117' }}
        >
          {item.bestResult?.imageUrl ? (
            <img
              src={item.bestResult.imageUrl}
              alt={item.bestResult.name}
              className="w-full h-full object-contain p-1"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#484F58" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
            </svg>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-snug mb-1 truncate" style={{ color: '#E6EDF3' }}>
            {item.query}
          </p>

          {item.bestResult ? (
            <div className="flex items-center gap-2">
              <StoreIcon store={item.bestResult.store} size="sm" />
              <span className="font-bold text-sm" style={{ color: '#00D4AA' }}>
                {formatPrice(item.bestResult.price)}
              </span>
            </div>
          ) : (
            <span className="text-xs" style={{ color: '#484F58' }}>No price data</span>
          )}

          <p className="text-xs mt-1" style={{ color: '#484F58' }}>
            {formatRelativeTime(item.addedAt)}
          </p>
        </div>

        {/* Expand chevron */}
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#484F58" strokeWidth="2"
          className="shrink-0 mt-1"
          style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 animate-slide-down border-t" style={{ borderColor: '#30363D' }}>
          <div className="pt-3 flex flex-col gap-3">
            {/* Note editor */}
            <div>
              <label className="text-xs font-medium mb-1.5 block" style={{ color: '#8B949E' }}>
                Note
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(0, 212, 170, 0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 170, 0.1)' }}
                onBlur={(e) => { handleNoteBlur(); e.target.style.borderColor = '#30363D'; e.target.style.boxShadow = 'none' }}
                placeholder="Add a note..."
                rows={2}
                className="w-full rounded-xl text-sm resize-none outline-none transition-all"
                style={{
                  background: '#0D1117',
                  border: '1px solid #30363D',
                  color: '#E6EDF3',
                  padding: '10px 12px',
                }}
              />
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              {item.bestResult && (
                <a
                  href={item.bestResult.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-colors"
                  style={{
                    background: '#1C2333',
                    color: '#E6EDF3',
                    padding: '10px',
                    minHeight: '44px',
                    border: '1px solid #30363D',
                  }}
                >
                  View on {formatStoreName(item.bestResult.store)}
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              )}

              <button
                onClick={handleDelete}
                className="flex items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: confirmDelete ? 'rgba(248, 81, 73, 0.15)' : '#1C2333',
                  color: confirmDelete ? '#F85149' : '#8B949E',
                  padding: '10px 16px',
                  minHeight: '44px',
                  border: `1px solid ${confirmDelete ? 'rgba(248, 81, 73, 0.3)' : '#30363D'}`,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
                {confirmDelete ? 'Confirm' : 'Remove'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
