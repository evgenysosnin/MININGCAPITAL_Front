'use client'
import { ProductCard } from '../product-card'
import { useProductsStore } from '@/entities/product/productsStore'
import { useFavoritesStore } from '@/shared/store/favoritesStore'
import { useMarketplaceStore } from '@/shared/store/marketplaceStore'
import { motion, AnimatePresence } from 'framer-motion'
import { filterProducts } from '@/shared/lib/filterProducts'

export const ProductGrid = () => {
  const { products, isLoading } = useProductsStore()
  const { favorites, toggleFavorite } = useFavoritesStore()
  const { filters } = useMarketplaceStore()
  const filteredProducts = filterProducts(products, filters)

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="col-span-full text-center py-8 text-muted-foreground">
          Загрузка товаров...
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            <ProductCard
              product={product}
              isFavorite={favorites.includes(String(product.id))}
              onToggleFavorite={() => toggleFavorite(String(product.id))}
            />
          </motion.div>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {filteredProducts.length === 0 && (
          <motion.div
            className="col-span-full text-center py-8 text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            Товары не найдены. Попробуйте изменить параметры фильтрации.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
