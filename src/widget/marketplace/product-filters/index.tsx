'use client'
import { useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { Label } from '@/shared/ui/components/label'
import { Separator } from '@/shared/ui/components/separator'
import { useMarketplaceStore } from '@/shared/store/marketplaceStore'
import { Button } from '@/shared/ui/components/button'
import { Input } from '@/shared/ui/components/input'
import { useAvailableFilters } from '@/shared/hooks/useAvailableFilters'
import { Checkbox } from '@/shared/ui/components/checkbox'
import { useProductsStore } from '@/entities/product/productsStore'
import { Loader } from '@/shared/ui/components/loader'

export const ProductFilters = () => {
  const {
    filters,
    setCategories,
    setHashingAlgorithms,
    setHashrateNames,
    setPriceRange,
    setHashrateRange,
    setElectricityRange,
    initializeFilters,
  } = useMarketplaceStore()

  const { products, isLoading } = useProductsStore()
  const availableFilters = useAvailableFilters()
  const isInitialized = useRef(false)

  useEffect(() => {
    if (!isInitialized.current && products.length > 0) {
      const [minPrice, maxPrice] = availableFilters.priceRange
      const [minHashrate, maxHashrate] = availableFilters.hashrateRange
      const [minElectricity, maxElectricity] = availableFilters.electricityRange

      initializeFilters({
        categoryIds: availableFilters.categoryIds,
        hashingAlgorithmIds: availableFilters.hashingAlgorithmIds,
        hashrateNameIds: availableFilters.hashrateNameIds,
        priceRange: [minPrice, maxPrice],
        hashrateRange: [minHashrate, maxHashrate],
        electricityRange: [minElectricity, maxElectricity],
      })
      isInitialized.current = true
    }
  }, [availableFilters, initializeFilters, products.length])

  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : Number(value)
    if (type === 'min') {
      setPriceRange([numValue, Math.max(filters.priceRange[1], numValue)])
    } else {
      setPriceRange([Math.min(filters.priceRange[0], numValue), numValue])
    }
  }

  const handleHashrateChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : Number(value)
    if (type === 'min') {
      setHashrateRange([numValue, Math.max(filters.hashrateRange[1], numValue)])
    } else {
      setHashrateRange([Math.min(filters.hashrateRange[0], numValue), numValue])
    }
  }

  const handleElectricityChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : Number(value)
    if (type === 'min') {
      setElectricityRange([numValue, Math.max(filters.electricityRange[1], numValue)])
    } else {
      setElectricityRange([Math.min(filters.electricityRange[0], numValue), numValue])
    }
  }

  if (isLoading) {
    return <Loader />
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Фильтры</CardTitle>
        <Button variant="ghost" size="sm" onClick={() => {
           const [minPrice, maxPrice] = availableFilters.priceRange
           const [minHashrate, maxHashrate] = availableFilters.hashrateRange
           const [minElectricity, maxElectricity] = availableFilters.electricityRange

           initializeFilters({
             categoryIds: availableFilters.categoryIds,
             hashingAlgorithmIds: availableFilters.hashingAlgorithmIds,
             hashrateNameIds: availableFilters.hashrateNameIds,
             priceRange: [minPrice, maxPrice],
             hashrateRange: [minHashrate, maxHashrate],
             electricityRange: [minElectricity, maxElectricity],
           })

        }}>
          Сбросить
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-semibold">Категории</h4>
          <div className="space-y-2">
            {availableFilters.categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Label className="flex items-center gap-x-2">
                  <Checkbox
                    id={String(category.id)}
                    checked={filters.categories.includes(category.id)}
                    onCheckedChange={() => setCategories(category.id)}
                  />
                  {category.title}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold">Алгоритмы хеширования</h4>
          <div className="space-y-2">
            {availableFilters.hashingAlgorithms.map((algorithm) => (
              <div key={algorithm.id} className="flex items-center space-x-2">
                <Label className="flex items-center gap-x-2">
                  <Checkbox
                    id={String(algorithm.id)}
                    checked={filters.hashingAlgorithms.includes(algorithm.id)}
                    onCheckedChange={() => setHashingAlgorithms(algorithm.id)}
                  />
                  {algorithm.name}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold">Единицы измерения хешрейта</h4>
          <div className="space-y-2">
            {availableFilters.hashrateNames.map((hashrateName) => (
              <div key={hashrateName.id} className="flex items-center space-x-2">
                <Label className="flex items-center gap-x-2">
                  <Checkbox
                    id={String(hashrateName.id)}
                    checked={filters.hashrateNames.includes(hashrateName.id)}
                    onCheckedChange={() => setHashrateNames(hashrateName.id)}
                  />
                  {hashrateName.name}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold">Хешрейт</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-hashrate">Минимальный</Label>
              <Input
                id="min-hashrate"
                type="number"
                min={availableFilters.hashrateRange[0]}
                max={availableFilters.hashrateRange[1]}
                value={filters.hashrateRange[0]}
                onChange={(e) => handleHashrateChange('min', e.target.value)}
                placeholder="От"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-hashrate">Максимальный</Label>
              <Input
                id="max-hashrate"
                type="number"
                min={availableFilters.hashrateRange[0]}
                max={availableFilters.hashrateRange[1]}
                value={filters.hashrateRange[1]}
                onChange={(e) => handleHashrateChange('max', e.target.value)}
                placeholder="До"
              />
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold">Энергопотребление (Вт)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-electricity">Минимальное</Label>
              <Input
                id="min-electricity"
                type="number"
                min={availableFilters.electricityRange[0]}
                max={availableFilters.electricityRange[1]}
                value={filters.electricityRange[0]}
                onChange={(e) => handleElectricityChange('min', e.target.value)}
                placeholder="От"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-electricity">Максимальное</Label>
              <Input
                id="max-electricity"
                type="number"
                min={availableFilters.electricityRange[0]}
                max={availableFilters.electricityRange[1]}
                value={filters.electricityRange[1]}
                onChange={(e) => handleElectricityChange('max', e.target.value)}
                placeholder="До"
              />
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold">Цена</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-price">Минимальная цена</Label>
              <Input
                id="min-price"
                type="number"
                min={availableFilters.priceRange[0]}
                max={availableFilters.priceRange[1]}
                value={filters.priceRange[0]}
                onChange={(e) => handlePriceChange('min', e.target.value)}
                placeholder="От"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-price">Максимальная цена</Label>
              <Input
                id="max-price"
                type="number"
                min={availableFilters.priceRange[0]}
                max={availableFilters.priceRange[1]}
                value={filters.priceRange[1]}
                onChange={(e) => handlePriceChange('max', e.target.value)}
                placeholder="До"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// TODO move to utils
// const getCategoryName = (slug: string) => {
//   const names: Record<string, string> = {
//     asic: 'ASIC майнеры',
//     gpu: 'GPU фермы',
//     parts: 'Комплектующие',
//   }
//   return names[slug] || slug
// }

// const getManufacturerName = (slug: string) => {
//   const names: Record<string, string> = {
//     bitmain: 'Bitmain',
//     whatsminer: 'Whatsminer',
//     innosilicon: 'Innosilicon',
//   }
//   return names[slug] || slug
// }
