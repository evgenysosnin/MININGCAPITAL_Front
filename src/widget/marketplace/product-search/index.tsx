'use client'
import { Input } from '@/shared/ui/components/input'
import { Search } from 'lucide-react'
import { useMarketplaceStore } from '@/shared/store/marketplaceStore'

export const ProductSearch = () => {
  const { setSearch } = useMarketplaceStore()

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Поиск по товарам..."
        className="pl-10"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  )
}
