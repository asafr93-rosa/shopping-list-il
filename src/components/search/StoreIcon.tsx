interface StoreColors {
  bg: string
  text: string
}

function getStoreColors(store: string): StoreColors {
  const s = store.toLowerCase()
  if (s.includes('zap')) return { bg: 'rgba(59, 130, 246, 0.15)', text: '#60A5FA' }
  if (s.includes('ksp')) return { bg: 'rgba(249, 115, 22, 0.15)', text: '#FB923C' }
  if (s.includes('bug')) return { bg: 'rgba(239, 68, 68, 0.15)', text: '#F87171' }
  if (s.includes('amazon')) return { bg: 'rgba(251, 191, 36, 0.15)', text: '#FCD34D' }
  if (s.includes('idigital') || s.includes('apple')) return { bg: 'rgba(156, 163, 175, 0.15)', text: '#D1D5DB' }
  // Default: teal-ish neutral
  return { bg: 'rgba(0, 212, 170, 0.1)', text: '#6EE7B7' }
}

interface Props {
  store: string
  size?: 'sm' | 'md'
}

export default function StoreIcon({ store, size = 'md' }: Props) {
  const colors = getStoreColors(store)
  // Truncate long store names
  const label = store.length > 14 ? store.slice(0, 12) + '…' : store
  return (
    <span
      className="font-semibold rounded-lg whitespace-nowrap"
      style={{
        background: colors.bg,
        color: colors.text,
        padding: size === 'sm' ? '2px 8px' : '3px 10px',
        fontSize: size === 'sm' ? '11px' : '12px',
      }}
    >
      {label}
    </span>
  )
}
