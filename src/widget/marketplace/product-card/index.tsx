'use client'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardFooter } from '@/shared/ui/components/card'
import { Button } from '@/shared/ui/components/button'
import { Heart, Scale } from 'lucide-react'
import { Product } from '@/entities/product'
import { Badge } from '@/shared/ui/components/badge'
import { useState, useEffect } from 'react'
import { useCompareStore } from '@/shared/store/compareStore'
import { useCartStore } from '@/shared/store/cartStore'
import { toast } from 'sonner'
import { ProductCardDialog } from './dialog'
import { H3 } from '@/shared/ui/components/typography'
import { formatKilowatts } from '@/shared/lib/formatKilowatts'
import { priceFormat } from '@/shared/lib/priceFormat'

interface ProductCardProps {
  product: Product
  onToggleFavorite: () => void
  isFavorite: boolean
}

export const ProductCard = ({ product, onToggleFavorite, isFavorite }: ProductCardProps) => {
  const [isShowDetails, setIsShowDetails] = useState(false)
  const { compareItems, addToCompare, removeFromCompare } = useCompareStore()
  const { addToCart, getQuantity, isLoading, error } = useCartStore()
  const isInCompare = compareItems.includes(String(product.id))
  const quantity = getQuantity(product.id)
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const mainImage = product.images.find((img) => img.hasMain) || product.images[0]
  // const imageUrl = mainImage ? mainImage.path : '/images/rig.jpeg'

  const handleCompareToggle = () => {
    if (isInCompare) {
      removeFromCompare(product.id)
      toast.success('Товар удален из сравнения')
    } else {
      if (compareItems.length >= 4) {
        toast.error('Можно сравнивать не более 4 товаров')
        return
      }
      addToCompare(product.id)
      toast.success('Товар добавлен к сравнению')
    }
  }

  const handleAddToCart = async () => {
    setIsAdding(true)
    await addToCart(product.id)

    if (!error) {
      toast.success('Товар добавлен в корзину')
    }

    setIsAdding(false)
  }

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow flex flex-col justify-between">
        <div>
          <CardHeader className="relative p-0">
            <div className="relative h-48 w-full">
              <Image
                src="/images/rig.jpeg"
                alt={mainImage?.title || `${product.title} - изображение`}
                fill
                className="object-cover rounded-t-lg"
              />
            </div>

            <div className="absolute top-2 right-2 flex gap-2 z-10">
              <Button variant="outline" size="icon" onClick={onToggleFavorite}>
                <Heart className={isFavorite ? 'fill-red-500 stroke-red-500' : ''} />
              </Button>

              <Button variant="outline" size="icon" onClick={handleCompareToggle}>
                <Scale className={isInCompare ? 'stroke-lime-700' : ''} />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-4">
            <H3 className="font-semibold">{product.title}</H3>
            <div className="mt-4 text-xl font-bold">{priceFormat(product.price)}</div>

            <div className="flex gap-2 mt-2 flex-wrap">
              <Badge variant="default">
                {product.hashrate} {product.hashrateName.name}
              </Badge>

              <Badge variant="default">{product.category.title}</Badge>
              <Badge variant="secondary">{product.hashingAlgorithm.name}</Badge>
              <Badge variant="secondary">{formatKilowatts(product.electricity)}</Badge>
            </div>
          </CardContent>
        </div>

        <CardFooter className="p-4 pt-0 flex gap-2 flex-wrap">
          <Button onClick={() => setIsShowDetails(true)} variant="secondary" className="flex-1">
            Подробнее
          </Button>

          <Button onClick={handleAddToCart} className="flex-1" disabled={isLoading}>
            {isAdding ? 'Добавление' : quantity > 0 ? `В корзине (${quantity})` : 'В корзину'}
          </Button>
        </CardFooter>
      </Card>

      <ProductCardDialog
        isFavorite={isFavorite}
        isInCompare={isInCompare}
        isOpen={isShowDetails}
        isPossibleEdit={true}
        onAddToCart={handleAddToCart}
        onCompareToggle={handleCompareToggle}
        onOpenChange={setIsShowDetails}
        onToggleFavorite={onToggleFavorite}
        product={product}
        quantity={quantity}
        title={product.title}
      />
    </>
  )
}
