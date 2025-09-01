'use client'

import { useCompareStore } from '@/shared/store/compareStore'
import { useProductsStore } from '@/entities/product/productsStore'
import { Button } from '@/shared/ui/components/button'
import { X, ArrowLeft } from 'lucide-react'
// import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Loader } from '@/shared/ui/components/loader'
import { H1, H3, Text } from '@/shared/ui/components/typography'
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from '@/shared/ui/components/carousel'
import { useRouter } from 'next/navigation'
import { Product } from '@/entities/product'

export default function ComparePage() {
  const router = useRouter()
  const { compareItems, removeFromCompare, clearCompare } = useCompareStore()
  const allProducts = useProductsStore((state) => state.products)
  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const compareProducts = allProducts.filter((product) =>
      compareItems.includes(String(product.id)),
    )
    setProducts(compareProducts)
    setLoading(false)
  }, [compareItems, allProducts])

  if (loading) {
    return <Loader />
  }

  if (products.length === 0) {
    return (
      <div className="container py-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/marketplace')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <H1 className="text-2xl font-bold">Сравнение товаров</H1>
        </div>
        <Text>Нет товаров для сравнения</Text>
      </div>
    )
  }

  // const allSpecKeys = Array.from(new Set(products.flatMap((p) => Object.keys(p.specifications))))

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/marketplace')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <H1 className="text-2xl font-bold">Сравнение товаров</H1>
        </div>
        <Button variant="destructive" onClick={() => clearCompare()}>
          Очистить все
        </Button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: `repeat(${products.length}, 1fr)` }}>
        {products.map((product) => (
          <div key={product.id} className="relative border-r p-4 last:border-r-0">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 z-10"
              onClick={() => removeFromCompare(product.id)}
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="aspect-square relative mb-4">
              {/* <Carousel className="w-full">
                <CarouselContent>
                  {product.images.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-square">
                        <Image
                          src={image}
                          alt={`${product.name} - изображение ${index + 1}`}
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {product.images.length > 1 && (
                  <>
                    <CarouselPrevious className="left-2" />
                    <CarouselNext className="right-2" />
                  </>
                )}
              </Carousel> */}
            </div>

            <H3>{product.title}</H3>
            {/* <p className="text-2xl font-bold mb-4">${product.price.toLocaleString()}</p> */}

            {/* Характеристики */}
            {/* <div className="space-y-2">
              {allSpecKeys.map((key) => (
                <div key={key} className="border-t pt-2">
                  <dt className="text-sm text-muted-foreground">{getSpecificationName(key)}</dt>
                  <dd className="font-medium">{product.specifications[key] || '-'}</dd>
                </div>
              ))}
            </div> */}
          </div>
        ))}
      </div>
    </div>
  )
}

// const getSpecificationName = (key: string) => {
//   const names: Record<string, string> = {
//     hashRate: 'Хешрейт',
//     powerConsumption: 'Потребление энергии',
//     efficiency: 'Эффективность',
//     interface: 'Интерфейс',
//     gpuCount: 'Количество GPU',
//     power: 'Мощность',
//     certification: 'Сертификация',
//   }
//   return names[key] || key
// }
