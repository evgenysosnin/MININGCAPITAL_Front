import Link from 'next/link'
import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { H1 } from '@/shared/ui/components/typography'

export default function NewProductPage() {
  return (
    <div className="container py-8">
      <H1>Загрузка и обновление товаров</H1>

      <div className="grid grid-cols-2 gap-6 mt-8">
        <Link href="/marketplace/products/new/form">
          <Card className="h-full hover:bg-muted/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle>Вручную</CardTitle>

              <CardDescription>
                Добавляйте товары по одному
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/marketplace/products/new/excel">
          <Card className="h-full hover:bg-muted/50 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle>Шаблоном Excel</CardTitle>

              <CardDescription>
                Загружайте много товаров с помощью шаблона Excel
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  )
}
