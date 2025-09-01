'use client'

import { useProfile } from '@/shared/store/profileStore'
import { useRouter, useSearchParams } from 'next/navigation'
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
import Link from 'next/link'
import { toast } from 'sonner'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'
import { useEffect } from 'react'
import { components } from '@/shared/models/api/types'

const formSchema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(8, 'Минимум 8 символов'),
})

function LoginContent() {
  const { push } = useRouter()
  const searchParams = useSearchParams()
  const { clear } = useProfile((state) => state)

  useEffect(() => {
    if (searchParams.get('isAuth') === 'false') {
      clear()
    }
  }, [searchParams, clear])

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const body: Omit<
        components['schemas']['Body_login_handler_backend_api_access_login_post'],
        'scope' | 'grant_type' | 'client_id' | 'client_secret'
      > = {
        username: values.email,
        password: values.password,
      }

      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      push('/')
      toast.success('Добро пожаловать!')
    } catch (error) {
      form.setError('email', {
        message: error instanceof Error ? error.message : 'Неверный email или пароль',
      })
    }
  }

  const onSubmitWithConfirm = async (values: z.infer<typeof formSchema>) => {
    try {
      const body: Omit<
        components['schemas']['Body_login_two_factor_handler_backend_api_access_login_two_factor_post'],
        'scope' | 'grant_type' | 'client_id' | 'client_secret'
      > = {
        username: values.email,
        password: values.password,
      }

      const response = await fetch('/api/login-two-factor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      const { redirectUrl } = await response.json()

      push(`${redirectUrl}?email=${encodeURIComponent(values.email)}`)
    } catch (error) {
      console.error(error)
      form.setError('email', { message: 'Не удалось войти' })
    }
  }

  return (
    <div className="flex items-center justify-center min-w-[50%]">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader>
          <CardTitle className="text-center">Вход</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>

                    <FormControl>
                      <Input placeholder="Введите email" {...field} />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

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

              <div className="flex flex-col gap-2">
                <Button type="button" onClick={form.handleSubmit(onSubmit)} className="w-full">
                  Войти
                </Button>

                <Button
                  type="button"
                  onClick={form.handleSubmit(onSubmitWithConfirm)}
                  variant="outline"
                  className="w-full"
                >
                  Логин с подтверждением почты
                </Button>

                <Link href="/auth/recovery-password" className="text-sm text-blue-700 self-center">
                  Восстановить пароль
                </Link>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function Login() {
  return (
    <SuspenseLoader>
      <LoginContent />
    </SuspenseLoader>
  )
}
