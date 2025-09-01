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
import { useEffect, useState } from 'react'
import { EmailSentSuccess } from '@/features/profile/success'
import { components } from '@/shared/models/api/types'

const formSchema = z.object({ email: z.string().email() })
type FormValues = z.infer<typeof formSchema>

export const ProfileChangeEmailForm = () => {
  const { email } = useProfile()
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: email || '' },
  })

  // Обновляем форму при изменении данных в сторе
  useEffect(() => {
    form.reset({
      email: email || '',
    })
  }, [form, email])

  const onSubmit = async (values: FormValues) => {
    try {
      const body: Omit<components['schemas']['ChangeEmailUserSchema'], 'env'> = {
        email: values.email,
      }

      const response = await fetch('/api/profile/change-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Не удалось запросить смену емейла')
      }

      setIsSuccess(true)
    } catch (error) {
      console.error(error)
    }
  }

  if (isSuccess) {
    return <EmailSentSuccess actionCallback={() => setIsSuccess(false)} actionText="Назад" />
  }

  return (
    <Card isAnimated>
      <CardHeader>
        <CardTitle>Сменить емейл</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Новый емейл</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите емейл" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Сменить емейл
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
