import { useProductsStore } from '@/entities/product/productsStore'
import { HASH_RATE_NAMES, MINING_ALGORITHMS, MINING_CATEGORIES } from '@/shared/models/constants'

export const useAvailableFilters = () => {
  const products = useProductsStore((state) => state.products)

  const categories = products
    .map((p) => MINING_CATEGORIES.find((c) => c.id === p.categoryId))
    .filter((category): category is typeof MINING_CATEGORIES[0] => category !== undefined)
    .filter((category, index, self) => self.findIndex((c) => c.id === category.id) === index)

  const hashingAlgorithms = products
    .map((p) => MINING_ALGORITHMS.find((a) => a.id === p.hashingAlgorithmsId))
    .filter((algo): algo is typeof MINING_ALGORITHMS[0] => algo !== undefined)
    .filter((algo, index, self) => self.findIndex((a) => a.id === algo.id) === index)

  const hashrateNames = products
    .map((p) => HASH_RATE_NAMES.find((n) => n.id === p.hashrateNameId))
    .filter((name): name is typeof HASH_RATE_NAMES[0] => name !== undefined)
    .filter((name, index, self) => self.findIndex((n) => n.id === name.id) === index)

  const categoryIds = categories.map((c) => c.id)
  const hashingAlgorithmIds = hashingAlgorithms.map((h) => h.id)
  const hashrateNameIds = hashrateNames.map((h) => h.id)

  const priceRange: [number, number] = products.reduce(
    (acc, product) => {
      return [Math.min(acc[0], product.price), Math.max(acc[1], product.price)]
    },
    [Infinity, -Infinity],
  )

  const hashrateRange: [number, number] = products.reduce(
    (acc, product) => {
      return [Math.min(acc[0], product.hashrate), Math.max(acc[1], product.hashrate)]
    },
    [Infinity, -Infinity],
  )

  const electricityRange: [number, number] = products.reduce(
    (acc, product) => {
      return [Math.min(acc[0], product.electricity), Math.max(acc[1], product.electricity)]
    },
    [Infinity, -Infinity],
  )

  return {
    categories,
    hashingAlgorithms,
    hashrateNames,
    categoryIds,
    hashingAlgorithmIds,
    hashrateNameIds,
    priceRange: priceRange[0] === Infinity ? [0, 0] : priceRange,
    hashrateRange: hashrateRange[0] === Infinity ? [0, 0] : hashrateRange,
    electricityRange: electricityRange[0] === Infinity ? [0, 0] : electricityRange,
  }
}
