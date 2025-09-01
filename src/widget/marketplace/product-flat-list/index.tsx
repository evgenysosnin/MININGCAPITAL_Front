import { useProductsStore } from '@/entities/product/productsStore'
import { useMarketplaceStore } from '@/shared/store/marketplaceStore'
import { ProductFlatItem } from './product-flat-item'
import { Loader } from '@/shared/ui/components/loader'
import { filterProducts } from '@/shared/lib/filterProducts'
import { AnimatePresence, motion } from 'framer-motion'

export function ProductFlatList() {
  const { products, isLoading } = useProductsStore()
  const { filters } = useMarketplaceStore()
  const filteredProducts = filterProducts(products, filters)

  if (isLoading) {
    return <Loader />
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Товары не найдены. Попробуйте изменить параметры фильтрации.
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <ProductFlatItem product={product} />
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
