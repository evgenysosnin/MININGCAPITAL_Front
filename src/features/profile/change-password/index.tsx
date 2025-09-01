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
import { toast } from 'sonner'
import { components } from '@/shared/models/api/types'

const formSchema = z.object({
  password: z.string().min(8, 'Минимум 8 символов'),
  newPassword: z.string().min(8, 'Минимум 8 символов'),
})

type FormValues = z.infer<typeof formSchema>

export const ChangePasswordForm = () => {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: '',
      newPassword: '',
    },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      const body: components['schemas']['ChangePasswordSchema'] = {
        password: values.password,
        newPassword: values.newPassword,
      }

      const response = await fetch('/api/profile/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Не удалось изменить пароль')
      }

      toast.success('Пароль успешно изменен')
      form.reset()
    } catch (error) {
      console.error(error)
      toast.error('Не удалось изменить пароль')
    }
  }

  return (
    <Card isAnimated>
      <CardHeader>
        <CardTitle>Изменение пароля</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Текущий пароль</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Введите текущий пароль" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Новый пароль</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Введите новый пароль" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Изменить пароль
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
