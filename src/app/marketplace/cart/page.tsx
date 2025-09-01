'use client'

import { useEffect } from 'react'
import { useCartStore } from '@/shared/store/cartStore'
import { useMinersStore } from '@/entities/miners/minersStore'
import { H1 } from '@/shared/ui/components/typography'
import { Button } from '@/shared/ui/components/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/shared/ui/components/card'
import { Loader } from '@/shared/ui/components/loader'
import { Trash2 } from 'lucide-react'
import Image from 'next/image'
import { priceFormat } from '@/shared/lib/priceFormat'
import { toast } from 'sonner'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Miner } from '@/entities/product'

export default function CartPage() {
  const router = useRouter()
  const { items, isLoading, error, fetchCart, removeFromCart, clearCart } = useCartStore()
  const { addMinerToUser } = useMinersStore()

  useEffect(() => {
    fetchCart()
  }, [fetchCart])

  useEffect(() => {
    if (error) {
      toast.error(error)
    }
  }, [error])

  const handleRemoveFromCart = async (cartItemId: number) => {
    await removeFromCart(cartItemId)
    if (!error) {
      toast.success('Товар удален из корзины')
    }
  }

  const handlePurchase = async () => {
    try {
      // TODO API

      // FIXME реальные значения
      const userId = 'user-123'

      items.forEach((item) => {
        const miner: Miner = {
          ...item.commodity,
          // FIXME реальные значения
          name: item.commodity.title,
          efficiency: 0.8, // FIXME реальные значения
          workingStatus: 'online',
          temperature: 65, // FIXME реальные значения
          lastConnect: new Date().toISOString(),
          pool: 'F2Pool',
          datacenter: 'DC-1 Москва',
          poolUid: 'F2Pool',
        }

        addMinerToUser(miner, userId)
      })

      await clearCart()
      toast.success('Покупка успешно совершена! Майнеры добавлены в ваш профиль')
      router.push('/miners')
    } catch (error) {
      console.error('Ошибка при оформлении заказа:', error)
      toast.error('Произошла ошибка при оформлении заказа')
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto py-6">
        <H1>Корзина</H1>
        <div className="mt-6 text-center">
          <p className="text-lg mb-4">Ваша корзина пуста</p>
          <Link href="/marketplace">
            <Button>Перейти в магазин</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-6">
      <H1>Корзина</H1>

      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <Card key={item.id}>
            <div className="flex flex-col md:flex-row">
              <div className="relative w-full md:w-48 h-48">
                <Image
                  // src={item.commodity.images[0]?.path || '/images/rig.jpeg'}
                  src={'/images/rig.jpeg'}
                  alt={item.commodity.title}
                  fill
                  className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                />
              </div>

              <div className="flex-1 flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold">{item.commodity.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.commodity.description}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveFromCart(item.id)}
                      disabled={isLoading}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="space-y-2">
                    <p>
                      Хешрейт: {item.commodity.hashrate} {item.commodity.hashrateName.name}
                    </p>
                    <p>Алгоритм: {item.commodity.hashingAlgorithm.name}</p>
                    <p>Категория: {item.commodity.category.title}</p>
                  </div>
                </CardContent>

                <CardFooter className="mt-auto">
                  <div className="text-xl font-bold">{priceFormat(item.commodity.price)}</div>
                </CardFooter>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <Link href="/marketplace">
          <Button variant="outline">Продолжить покупки</Button>
        </Link>

        <div className="text-right">
          <div className="text-2xl font-bold mb-2">
            Итого: {priceFormat(items.reduce((sum, item) => sum + item.commodity.price, 0))}
          </div>
          <Button size="lg" onClick={handlePurchase}>
            Оформить заказ
          </Button>
        </div>
      </div>
    </div>
  )
}
