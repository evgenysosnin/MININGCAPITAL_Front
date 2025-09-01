'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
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

const formSchema = z
  .object({
    password: z.string().min(8, 'Минимум 8 символов'),
    confirmPassword: z.string().min(8, 'Минимум 8 символов'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли должны совпадать',
    path: ['confirmPassword'],
  })

const RECOVERY_KEY_STORAGE_KEY = 'recovery-password-key'

export default function RecoveryPasswordPage({ params }: { params: Promise<{ key: string }> }) {
  const { push } = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  })

  useEffect(() => {
    params.then(({ key }) => {
      if (key) {
        localStorage.setItem(RECOVERY_KEY_STORAGE_KEY, key)
      }
    })
  }, [params])

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const key = localStorage.getItem(RECOVERY_KEY_STORAGE_KEY)

      if (!key) {
        throw new Error('Ключ восстановления не найден')
      }

      const body: Omit<components['schemas']['RecoveryPasswordUserSchema'], 'env'> = {
        password: values.password,
      }

      const response = await fetch(`/api/profile/recovery-password/${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      toast.success('Пароль успешно обновлен')
      localStorage.removeItem(RECOVERY_KEY_STORAGE_KEY)
      push('/auth/recovery-password?success=true')
    } catch (error) {
      console.error(error)
      form.setError('password', {
        message: error instanceof Error ? error.message : 'Не удалось обновить пароль',
      })
    }
  }

  return (
    <div className="flex items-center justify-center min-w-[50%]">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader>
          <CardTitle className="text-center">Создайте новый пароль</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Пароль</FormLabel>

                    <FormControl>
                      <Input type="password" placeholder="Введите пароль" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Повторите пароль</FormLabel>

                    <FormControl>
                      <Input type="password" placeholder="Введите пароль ещё раз" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">
                Сохранить новый пароль
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
