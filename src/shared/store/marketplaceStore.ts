import { create } from 'zustand'

export interface MarketplaceFilters {
  categories: number[]
  hashingAlgorithms: number[]
  hashrateNames: number[]
  priceRange: [number, number]
  hashrateRange: [number, number]
  electricityRange: [number, number]
  search: string
}

interface MarketplaceStore {
  filters: MarketplaceFilters
  setCategories: (categoryId: number) => void
  setHashingAlgorithms: (algorithmId: number) => void
  setHashrateNames: (hashrateNameId: number) => void
  setPriceRange: (range: [number, number]) => void
  setHashrateRange: (range: [number, number]) => void
  setElectricityRange: (range: [number, number]) => void
  setSearch: (search: string) => void
  clearFilters: () => void

  initializeFilters: (params: {
    categoryIds: number[]
    hashingAlgorithmIds: number[]
    hashrateNameIds: number[]
    priceRange: [number, number]
    hashrateRange: [number, number]
    electricityRange: [number, number]
  }) => void
}

const initialFilters: MarketplaceFilters = {
  categories: [],
  hashingAlgorithms: [],
  hashrateNames: [],
  priceRange: [0, 0],
  hashrateRange: [0, 0],
  electricityRange: [0, 0],
  search: '',
}

export const useMarketplaceStore = create<MarketplaceStore>((set) => ({
  filters: initialFilters,

  initializeFilters: (params) =>
    set({
      filters: {
        ...initialFilters,
        categories: params.categoryIds,
        hashingAlgorithms: params.hashingAlgorithmIds,
        hashrateNames: params.hashrateNameIds,
        priceRange: params.priceRange,
        hashrateRange: params.hashrateRange,
        electricityRange: params.electricityRange,
      },
    }),

  setCategories: (categoryId) =>
    set((state) => ({
      filters: {
        ...state.filters,
        categories: state.filters.categories.includes(categoryId)
          ? state.filters.categories.filter((id) => id !== categoryId)
          : [...state.filters.categories, categoryId],
      },
    })),

  setHashingAlgorithms: (algorithmId) =>
    set((state) => ({
      filters: {
        ...state.filters,
        hashingAlgorithms: state.filters.hashingAlgorithms.includes(algorithmId)
          ? state.filters.hashingAlgorithms.filter((id) => id !== algorithmId)
          : [...state.filters.hashingAlgorithms, algorithmId],
      },
    })),

  setHashrateNames: (hashrateNameId) =>
    set((state) => ({
      filters: {
        ...state.filters,
        hashrateNames: state.filters.hashrateNames.includes(hashrateNameId)
          ? state.filters.hashrateNames.filter((id) => id !== hashrateNameId)
          : [...state.filters.hashrateNames, hashrateNameId],
      },
    })),

  setPriceRange: (range) =>
    set((state) => ({
      filters: {
        ...state.filters,
        priceRange: range,
      },
    })),

  setHashrateRange: (range) =>
    set((state) => ({
      filters: {
        ...state.filters,
        hashrateRange: range,
      },
    })),

  setElectricityRange: (range) =>
    set((state) => ({
      filters: {
        ...state.filters,
        electricityRange: range,
      },
    })),

  setSearch: (search) =>
    set((state) => ({
      filters: {
        ...state.filters,
        search,
      },
    })),

  clearFilters: () =>
    set({
      filters: initialFilters,
    }),
}))
