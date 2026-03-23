import type { StoreName } from '../../lib/types'
import { formatStoreName } from '../../lib/formatters'

const STORE_COLORS: Record<StoreName, { bg: string; text: string }> = {
  zap: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60A5FA' },
  ksp: { bg: 'rgba(249, 115, 22, 0.15)', text: '#FB923C' },
  bug: { bg: 'rgba(239, 68, 68, 0.15)', text: '#F87171' },
}

interface Props {
  store: StoreName
  size?: 'sm' | 'md'
}

export default function StoreIcon({ store, size = 'md' }: Props) {
  const colors = STORE_COLORS[store]
  return (
    <span
      className="font-semibold rounded-lg"
      style={{
        background: colors.bg,
        color: colors.text,
        padding: size === 'sm' ? '2px 8px' : '3px 10px',
        fontSize: size === 'sm' ? '11px' : '12px',
      }}
    >
      {formatStoreName(store)}
    </span>
  )
}
