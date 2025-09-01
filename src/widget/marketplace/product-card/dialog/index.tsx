'use client'
import Image from 'next/image'
import { Button } from '@/shared/ui/components/button'
import { Heart, Scale } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/ui/components/dialog'
import { H4 } from '@/shared/ui/components/typography'
import { Separator } from '@/shared/ui/components/separator'
import { Product } from '@/entities/product'
import { formatKilowatts } from '@/shared/lib/formatKilowatts'
import { useState } from 'react'
import { priceFormat } from '@/shared/lib/priceFormat'

export const ProductCardDialog = (props: {
  isFavorite: boolean
  isInCompare: boolean
  isOpen: boolean
  isPossibleEdit: boolean
  onAddToCart: () => void
  onCompareToggle: () => void
  onOpenChange: (isOpen: boolean) => void
  onToggleFavorite: () => void
  product: Product
  quantity: number
  title: string
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const images =
    props.product.images.length > 0
      ? props.product.images
      : [{ path: '/images/rig.jpeg', title: props.title }]
  const currentImage = images[selectedImageIndex] || images[0]

  return (
    <Dialog open={props.isOpen} onOpenChange={props.onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="relative aspect-square">
              <Image
                // TODO
                // src={currentImage.path}
                src="/images/rig.jpeg"
                alt={currentImage.title || `${props.title} - изображение`}
                fill
                className="rounded-lg object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                      index === selectedImageIndex ? 'border-primary' : 'border-transparent'
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <Image
                      // TODO
                      // src={image.path}
                      src="/images/rig.jpeg"
                      alt={image.title || `${props.title} - изображение ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="text-2xl font-bold">{priceFormat(props.product.price)}</div>

            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={props.onToggleFavorite}>
                <Heart className={props.isFavorite ? 'fill-red-500 stroke-red-500' : ''} />
              </Button>

              <Button variant="outline" size="icon" onClick={props.onCompareToggle}>
                <Scale className={props.isInCompare ? 'stroke-lime-700' : ''} />
              </Button>

              <Button onClick={props.onAddToCart} className="flex-1">
                {props.quantity > 0 ? `В корзине (${props.quantity})` : 'В корзину'}
              </Button>
            </div>

            <div>
              <H4 className="font-semibold">Характеристики</H4>

              <dl className="mt-2 space-y-2">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Хешрейт</dt>
                  <dd>
                    {props.product.hashrate} {props.product.hashrateName.name}
                  </dd>
                </div>

                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Потребление энергии</dt>
                  <dd>{formatKilowatts(props.product.electricity)}</dd>
                </div>

                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Категория</dt>
                  <dd>{props.product.category.title}</dd>
                </div>

                {props.product.hashingAlgorithm && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Алгоритм хеширования</dt>
                    <dd>{props.product.hashingAlgorithm.name}</dd>
                  </div>
                )}

                {props.product.hashrateName && (
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Единица измерения хешрейта</dt>
                    <dd>{props.product.hashrateName.title}</dd>
                  </div>
                )}
              </dl>
            </div>

            <Separator />

            <div>
              <H4 className="font-semibold">Описание</H4>
              <p className="mt-2 text-muted-foreground">{props.product.description}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
