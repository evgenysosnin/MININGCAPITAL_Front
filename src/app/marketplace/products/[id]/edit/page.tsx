'use client'

import { useProductsStore } from '@/entities/product/productsStore'
import { Button } from '@/shared/ui/components/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/components/form'
import { Input } from '@/shared/ui/components/input'
import { Textarea } from '@/shared/ui/components/textarea'
import { H1 } from '@/shared/ui/components/typography'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { ProductFormValues, productFormSchema } from '@/entities/product'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/components/select'
import { HASH_RATE_NAMES, MINING_ALGORITHMS, MINING_CATEGORIES, MINING_STATUS } from '@/shared/models/constants'
import { components } from '@/shared/models/api/types'
import { useEffect } from 'react'
import { use } from 'react'
// import { MINEABLE_COINS, MINING_ALGORITHMS, MINING_POOLS } from '@/shared/models/crypto'
// import { Checkbox } from '@/shared/ui/components/checkbox'
// import { Label } from '@/shared/ui/components/label'

interface EditProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditProductPage({ params }: EditProductPageProps) {
  const router = useRouter()
  const { products, updateProduct } = useProductsStore()
  const { id } = use(params)
  const product = products.find((p) => p.id === Number(id))

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: product ? {
      title: product.title,
      hashrate: product.hashrate,
      categoryId: product.categoryId,
      hashingAlgorithmsId: product.hashingAlgorithmsId,
      hashrateNameId: product.hashrateNameId,
      description: product.description,
      electricity: product.electricity,
      status: product.status,
      price: product.price,
      poolUid: product.poolUid || '',
      images: product.images,
    } : {
      title: '',
      hashrate: 0,
      hashrateNameId: 0,
      categoryId: 0,
      hashingAlgorithmsId: 0,
      description: '',
      electricity: 0,
      status: 'PUBLISHED',
      price: 0,
      poolUid: '',
      images: [],
    }
  })

  // console.log(form.formState.errors)
  // console.log(form.formState.defaultValues)
  console.log('form.getValues()')

  // set form values when page is loaded
  useEffect(() => {
    if (product) {
      form.reset({
        categoryId: product.categoryId,
        description: product.description,
        electricity: product.electricity,
        hashingAlgorithmsId: product.hashingAlgorithmsId,
        hashrate: product.hashrate,
        hashrateNameId: product.hashrateNameId,
        images: product.images,
        poolUid: product.poolUid || '',
        price: product.price,
        status: product.status,
        title: product.title,
      })
    }
  }, [product, form])

  const onSubmit = async (values: ProductFormValues) => {
    try {
      const requestBody: components['schemas']['PatchCommoditySchema'] = {
        title: values.title,
        description: values.description,
        hashrate: values.hashrate,
        hashrateNameId: values.hashrateNameId,
        categoryId: values.categoryId,
        hashingAlgorithmsId: values.hashingAlgorithmsId,
        electricity: values.electricity,
        status: values.status,
        price: values.price,
        poolUid: values.poolUid,
      }

      const response = await fetch(`/api/marketplace/commodities/${id}`, {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        throw new Error('Ошибка при обновлении товара')
      }

      const updatedProduct = await response.json()
      updateProduct(updatedProduct)
      toast.success('Товар успешно обновлен')
      router.push('/marketplace')
    } catch (error) {
      toast.error('Ошибка при обновлении товара')
      console.error(error)
    }
  }

  if (!product) {
    return <div>Товар не найден</div>
  }

  return (
    <div className="container py-8">
      <H1>Редактировать товар</H1>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Информация о товаре</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Имя товара</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Категория</FormLabel>

                      <Select
                        onValueChange={(value) => {
                          const numValue = Number(value)
                          field.onChange(isNaN(numValue) ? 0 : numValue)
                        }}
                        value={field.value?.toString() || '0'}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите категорию" />
                        </SelectTrigger>

                        <SelectContent>
                          {MINING_CATEGORIES.map((category) => (
                            <SelectItem key={category.id} value={category.id.toString()}>
                              {category.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="hashingAlgorithmsId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Алгоритм майнинга</FormLabel>

                      <Select
                        onValueChange={(value) => {
                          const numValue = Number(value)
                          field.onChange(isNaN(numValue) ? 0 : numValue)
                        }}
                        value={field.value?.toString() || '0'}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите алгоритм" />
                        </SelectTrigger>

                        <SelectContent>
                          {MINING_ALGORITHMS.map((algorithm) => (
                            <SelectItem key={algorithm.id} value={algorithm.id.toString()}>
                              {algorithm.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="col-span-2">
                  <FormLabel>Хэшрейт</FormLabel>

                  <div className="grid grid-flow-col grid-cols-[1fr,_100px] gap-2">
                    <FormField
                      control={form.control}
                      name="hashrate"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input
                              type="number"
                              step={1}
                              onChange={(e) => {
                                const value = parseFloat(e.target.value)
                                field.onChange(isNaN(value) ? 0 : value)
                              }}
                              value={field.value}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="hashrateNameId"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <Select
                            onValueChange={(value) => {
                              const numValue = Number(value)
                              field.onChange(isNaN(numValue) ? 0 : numValue)
                            }}
                            value={field.value?.toString() || '0'}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Единица измерения" />
                            </SelectTrigger>

                            <SelectContent>
                              {HASH_RATE_NAMES.map((hashRate) => (
                                <SelectItem key={hashRate.id} value={hashRate.id.toString()}>
                                  {hashRate.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <FormField
                  control={form.control}
                  name="electricity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Потребление электроэнергии (кВт)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step={1}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value)
                            field.onChange(isNaN(value) ? 0 : value)
                          }}
                          value={field.value}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Цена</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step={1}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value)
                            field.onChange(isNaN(value) ? 0 : value)
                          }}
                          value={field.value}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="poolUid"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ID пула</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="status"

                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Статус</FormLabel>

                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите статус" />
                        </SelectTrigger>

                        <SelectContent>
                          {MINING_STATUS.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status === 'PUBLISHED' ? 'Опубликован' : 'Удален'}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Описание</FormLabel>

                      <FormControl>
                        <Textarea {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Отмена
                </Button>

                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
