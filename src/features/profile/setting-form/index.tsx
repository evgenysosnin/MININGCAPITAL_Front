'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/shared/ui/components/button'
import { Input } from '@/shared/ui/components/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/ui/components/form'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { useProfile } from '@/shared/store/profileStore'
import { useEffect } from 'react'
import { components } from '@/shared/models/api/types'

const formSchema = z.object({
  firstName: z.string().nullable().optional(),
  lastName: z.string().nullable().optional(),
  middleName: z.string().nullable().optional(),
})

type FormValues = z.infer<typeof formSchema>

export const ProfileSettingForm = () => {
  const { firstName, lastName, middleName, setProfile } = useProfile()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: firstName || '',
      lastName: lastName || '',
      middleName: middleName || '',
    },
  })

  // Обновляем форму при изменении данных в сторе
  useEffect(() => {
    form.reset({
      firstName: firstName || '',
      lastName: lastName || '',
      middleName: middleName || '',
    })
  }, [form, firstName, lastName, middleName])

  const onSubmit = async (values: FormValues) => {
    try {
      const body: components['schemas']['PatchUserSchema'] = {
        firstName: values.firstName,
        lastName: values.lastName,
        middleName: values.middleName,
      }

      const response = await fetch('/api/profile/update', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Не удалось обновить профиль')
      }

      setProfile({
        firstName: values.firstName,
        lastName: values.lastName,
        middleName: values.middleName,
      })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Card isAnimated>
      <CardHeader>
        <CardTitle>Настройки профиля</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Имя</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите имя" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Фамилия</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите фамилию" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="middleName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Отчество</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите отчество" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Сохранить изменения
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
