import type { StoreName } from './types'

export function formatPrice(price: number): string {
  return '₪' + price.toLocaleString('he-IL', { maximumFractionDigits: 0 })
}

export function formatStoreName(store: StoreName): string {
  const names: Record<StoreName, string> = {
    zap: 'Zap',
    ksp: 'KSP',
    bug: 'Bug',
  }
  return names[store]
}

export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return new Date(iso).toLocaleDateString('en-IL')
}
