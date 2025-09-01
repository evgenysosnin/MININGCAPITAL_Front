'use client'
import { H1 } from '@/shared/ui/components/typography'
import { ProductGrid } from '@/widget/marketplace/product-grid'
import { ProductFlatList } from '@/widget/marketplace/product-flat-list'
// import { ProductFilters } from '@/widget/marketplace/product-filters'
// import { ProductSearch } from '@/widget/marketplace/product-search'
import Link from 'next/link'
import { Button } from '@/shared/ui/components/button'
import { useCompareStore } from '@/shared/store/compareStore'
import { useCartStore } from '@/shared/store/cartStore'
import { Badge } from '@/shared/ui/components/badge'
import { Plus, ShoppingCart } from 'lucide-react'
import { useProfile } from '@/shared/store/profileStore'
import { ProductSearch } from '@/widget/marketplace/product-search'
import { ProductFilters } from '@/widget/marketplace/product-filters'
import { useEffect } from 'react'
import { useProductsStore } from '@/entities/product/productsStore'

export default function MarketplacePage() {
  const { compareItems } = useCompareStore()
  const { role } = useProfile()
  const { items, fetchCart } = useCartStore()
  const { fetchProducts } = useProductsStore()
  const cartItemsCount = items.length // Количество уникальных товаров в корзине
  const isPossibleAddProduct = role === 'admin' || role === 'sales'
  const isUser = role === 'user'

  // Загружаем корзину при монтировании компонента
  useEffect(() => {
    fetchCart()
    fetchProducts()
  }, [fetchCart, fetchProducts])

  return (
    <div className="space-y-6 container">
      <div className="flex items-center flex-wrap gap-2">
        <div className="flex items-center gap-4">
          <H1>Маркетплейс</H1>

          {isPossibleAddProduct && (
            <Link href="/marketplace/products/new">
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Добавить товар
              </Button>
            </Link>
          )}
        </div>

        <div className="flex gap-4 flex-wrap">
          {isUser && (
            <>
              <Link href="/marketplace/favorites">
                <Button>Посмотреть моё избранное</Button>
              </Link>

              <Link href="/marketplace/compare">
                <Button variant="secondary" className="relative">
                  Сравнить товары
                  {compareItems.length > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2">
                      {compareItems.length}
                    </Badge>
                  )}
                </Button>
              </Link>

              <Link href="/marketplace/cart">
                <Button variant="secondary" className="relative">
                  <ShoppingCart className="mr-2" />
                  Корзина
                  {cartItemsCount > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2">
                      {cartItemsCount}
                    </Badge>
                  )}
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6">
        <ProductSearch />
        <ProductFilters />
        {role === 'user' ? <ProductGrid /> : <ProductFlatList />}
      </div>
    </div>
  )
}
