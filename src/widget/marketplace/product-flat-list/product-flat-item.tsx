import { Product } from '@/entities/product'
import { priceFormat } from '@/shared/lib/priceFormat'
import { Badge } from '@/shared/ui/components/badge'
import { Button } from '@/shared/ui/components/button'
import { Card } from '@/shared/ui/components/card'
import { H5 } from '@/shared/ui/components/typography'
import { MoreVertical, Pencil, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/components/dropdown-menu'
import { useProductsStore } from '@/entities/product/productsStore'
import { toast } from 'sonner'
import { useState } from 'react'

interface ProductFlatItemProps {
  product: Product
}

export function ProductFlatItem({ product }: ProductFlatItemProps) {
  const [isLoading, setIsLoading] = useState(false)
  const deleteCommodity = useProductsStore((state) => state.deleteCommodity)

  const handleDelete = async () => {
    try {
      setIsLoading(true)
      await deleteCommodity(product.id)
      toast.success('Товар успешно удален')
    } catch (error) {
      toast.error('Ошибка при удалении товара')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="p-4">
      <div className="flex items-center gap-4">
        <div className="relative w-16 h-16">
          <Image
            src={product.images?.[0]?.path || '/images/rig.jpeg'}
            alt={product.title}
            fill
            className="object-contain"
          />
        </div>

        <div className="flex-1">
          <H5 className="font-medium">{product.title}</H5>
          <div className="text-sm text-muted-foreground">{product.category.title}</div>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={product.status === 'PUBLISHED' ? 'secondary' : 'default'}>
            {product.status}
          </Badge>

          <div className="text-lg font-semibold">{priceFormat(product.price)}</div>
        </div>

        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="outline">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/marketplace/products/${product.id}/edit`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Редактировать
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem onClick={handleDelete} disabled={isLoading}>
                <Trash2 className="mr-2 h-4 w-4" />
                {isLoading ? 'Удаление...' : 'Удалить'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Card>
  )
}
