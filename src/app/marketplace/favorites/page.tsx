import { H2 } from '@/shared/ui/components/typography'
import { ProductGrid } from '@/widget/marketplace/favorites/product-grid'

export default function FavoritesPage() {
  return (
    <div className="space-y-6 container">
      <H2>Избранное</H2>
      <ProductGrid />
    </div>
  )
}
