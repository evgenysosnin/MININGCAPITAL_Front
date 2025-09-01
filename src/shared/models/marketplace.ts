export interface Category {
  id: number
  title: string
  dateCreate: string
  dateUpdate: string
}

export interface Manufacturer {
  id: number
  name: string
  dateCreate: string
  dateUpdate: string
}

export interface MarketplaceFilters {
  categories: number[]
  manufacturers: number[]
  priceRange: [number, number]
  hashRateRange: [number, number]
  search: string
  miningAlgorithms: number[]
  mineableCoins: string[]
  supportedPools: string[]
}
