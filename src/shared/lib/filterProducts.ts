import { Product } from '@/entities/product'
import { MarketplaceFilters } from '@/shared/store/marketplaceStore'

export const filterProducts = (products: Product[], filters: MarketplaceFilters) => {
  return products.filter((product) => {
    // Фильтрация по категориям
    if (filters.categories.length > 0 && !filters.categories.includes(product.categoryId)) {
      return false
    }

    // Фильтрация по алгоритмам хеширования
    if (
      filters.hashingAlgorithms.length > 0 &&
      !filters.hashingAlgorithms.includes(product.hashingAlgorithmsId)
    ) {
      return false
    }

    // Фильтрация по единицам измерения хешрейта
    if (
      filters.hashrateNames.length > 0 &&
      !filters.hashrateNames.includes(product.hashrateNameId)
    ) {
      return false
    }

    // Фильтрация по хешрейту
    const [minHashrate, maxHashrate] = filters.hashrateRange
    if (product.hashrate < minHashrate || product.hashrate > maxHashrate) {
      return false
    }

    // Фильтрация по энергопотреблению
    const [minElectricity, maxElectricity] = filters.electricityRange
    if (product.electricity < minElectricity || product.electricity > maxElectricity) {
      return false
    }

    // Фильтрация по цене
    const [minPrice, maxPrice] = filters.priceRange
    if (product.price < minPrice || product.price > maxPrice) {
      return false
    }

    // Фильтрация по поисковому запросу
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      const titleLower = product.title.toLowerCase()
      if (!titleLower.includes(searchLower)) {
        return false
      }
    }

    return true
  })
}
