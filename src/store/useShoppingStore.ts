import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { SavedItem, SearchResult } from '../lib/types'

interface ShoppingState {
  savedItems: SavedItem[]
  addItem: (query: string, bestResult: SearchResult | null) => void
  removeItem: (id: string) => void
  updateNote: (id: string, note: string) => void
  clearAll: () => void
}

export const useShoppingStore = create<ShoppingState>()(
  persist(
    (set) => ({
      savedItems: [],

      addItem: (query, bestResult) =>
        set((s) => ({
          savedItems: [
            ...s.savedItems,
            {
              id: crypto.randomUUID(),
              query,
              note: '',
              bestResult,
              addedAt: new Date().toISOString(),
            },
          ],
        })),

      removeItem: (id) =>
        set((s) => ({
          savedItems: s.savedItems.filter((i) => i.id !== id),
        })),

      updateNote: (id, note) =>
        set((s) => ({
          savedItems: s.savedItems.map((i) =>
            i.id === id ? { ...i, note } : i
          ),
        })),

      clearAll: () => set({ savedItems: [] }),
    }),
    {
      name: 'shopping-list-v1',
      onRehydrateStorage: () => (state) => {
        if (state?.savedItems) {
          state.savedItems = state.savedItems.map((item) => ({
            ...item,
            note: item.note ?? '',
            bestResult: item.bestResult ?? null,
          }))
        }
      },
    }
  )
)
