'use client'

import { useFavoritesStore } from '@/shared/store/favoritesStore'
import { useProductsStore } from '@/entities/product/productsStore'
import { Button } from '@/shared/ui/components/button'
import { H3 } from '@/shared/ui/components/typography'
import { ProductCard } from '@/widget/marketplace/product-card'
import Link from 'next/link'

export const ProductGrid = () => {
  const { favorites, toggleFavorite } = useFavoritesStore()
  const products = useProductsStore((state) => state.products)
  const filteredProducts = products.filter((product) => favorites.includes(String(product.id)))

  return (
    <>
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleFavorite={() => toggleFavorite(String(product.id))}
              isFavorite={favorites.includes(String(product.id))}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-4">
          <H3>У вас нет избранных товаров</H3>

          <Link href="/marketplace">
            <Button>Вернуться на Маркетплейс</Button>
          </Link>
        </div>
      )}
    </>
  )
}
