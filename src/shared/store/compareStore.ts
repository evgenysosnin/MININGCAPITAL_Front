import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type CompareStore = {
  compareItems: string[]
  addToCompare: (productId: number) => void
  removeFromCompare: (productId: number) => void
  clearCompare: () => void
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set) => ({
      compareItems: [],
      addToCompare: (productId) =>
        set((state) => ({
          compareItems:
            state.compareItems.length < 4 && !state.compareItems.includes(String(productId))
              ? [...state.compareItems, String(productId)]
              : state.compareItems,
        })),
      removeFromCompare: (productId) =>
        set((state) => ({
          compareItems: state.compareItems.filter((id) => id !== String(productId)),
        })),
      clearCompare: () => set({ compareItems: [] }),
    }),
    {
      name: 'compare-storage',
    },
  ),
)
