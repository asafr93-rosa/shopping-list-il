import { useState } from 'react'
import { useShoppingStore } from '../store/useShoppingStore'
import ShoppingItem from '../components/list/ShoppingItem'
import EmptyList from '../components/list/EmptyList'
import { formatPrice } from '../lib/formatters'

export default function ListPage() {
  const { savedItems, clearAll } = useShoppingStore()
  const [confirmClear, setConfirmClear] = useState(false)

  const total = savedItems.reduce((sum, item) => sum + (item.bestResult?.price ?? 0), 0)
  const itemsWithPrice = savedItems.filter((i) => i.bestResult?.price).length

  function handleClearAll() {
    if (confirmClear) {
      clearAll()
      setConfirmClear(false)
    } else {
      setConfirmClear(true)
      setTimeout(() => setConfirmClear(false), 3000)
    }
  }

  return (
    <div className="flex flex-col" style={{ height: '100%' }}>
      {/* Header */}
      <div
        className="shrink-0 border-b"
        style={{ borderColor: '#30363D' }}
      >
        <div className="flex items-center justify-between" style={{ padding: '16px 16px 12px' }}>
          <div className="flex items-center gap-2">
            <h1 className="font-bold" style={{ color: '#E6EDF3', fontSize: '18px' }}>
              My List
            </h1>
            {savedItems.length > 0 && (
              <span
                className="text-xs font-bold rounded-full px-2 py-0.5"
                style={{ background: 'rgba(0, 212, 170, 0.15)', color: '#00D4AA' }}
              >
                {savedItems.length}
              </span>
            )}
          </div>

          {savedItems.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-xs font-semibold rounded-lg transition-all"
              style={{
                color: confirmClear ? '#F85149' : '#8B949E',
                padding: '6px 12px',
                minHeight: '44px',
                background: confirmClear ? 'rgba(248, 81, 73, 0.1)' : 'transparent',
              }}
            >
              {confirmClear ? 'Confirm clear' : 'Clear all'}
            </button>
          )}
        </div>

        {/* Total price bar — only show when 2+ items with prices */}
        {itemsWithPrice >= 2 && (
          <div
            className="flex items-center justify-between"
            style={{ padding: '10px 16px', background: 'rgba(0, 212, 170, 0.05)', borderTop: '1px solid rgba(0, 212, 170, 0.12)' }}
          >
            <span className="text-xs font-medium" style={{ color: '#8B949E' }}>
              Estimated total ({itemsWithPrice} items)
            </span>
            <span className="font-bold" style={{ color: '#00D4AA', fontSize: '16px' }}>
              {formatPrice(total)}
            </span>
          </div>
        )}
      </div>

      {/* List content */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '16px' }}>
        {savedItems.length === 0 ? (
          <EmptyList />
        ) : (
          <div className="flex flex-col gap-3">
            {[...savedItems].reverse().map((item, i) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <ShoppingItem item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
