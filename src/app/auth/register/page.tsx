'use client'

import { useProfile } from '@/shared/store/profileStore'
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
import { components } from '@/shared/models/api/types'

const formSchema = z
  .object({
    email: z.string().email('Некорректный email'),
    password: z.string().min(8, 'Минимум 8 символов'),
    confirmPassword: z.string().min(8, 'Минимум 8 символов'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Пароли должны совпадать',
    path: ['confirmPassword'],
  })

export default function Register() {
  const { push } = useRouter()
  const setProfile = useProfile((state) => state.setProfile)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const body: Omit<components['schemas']['RegisterSchema'], 'env'> = {
        email: values.email,
        password: values.password,
      }

      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      setProfile({ email: values.email })
      push('/')
    } catch (error) {
      console.error(error)
      form.setError('email', { message: 'Не удалось зарегистрировать' })
    }
  }

  const onSubmitWithConfirm = async (values: z.infer<typeof formSchema>) => {
    try {
      const body: Omit<components['schemas']['RegisterSchema'], 'env'> = {
        email: values.email,
        password: values.password,
      }

      const response = await fetch('/api/register-confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error()
      }

      push(`/auth/register/confirm?email=${encodeURIComponent(values.email)}`)
    } catch (error) {
      console.error(error)
      form.setError('email', { message: 'Не удалось отправить письмо подтверждения' })
    }
  }

  return (
    <div className="flex items-center justify-center min-w-[50%]">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader>
          <CardTitle className="text-center">Регистрация</CardTitle>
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

              <div className="flex flex-col gap-2">
                <Button type="button" onClick={form.handleSubmit(onSubmit)} className="w-full">
                  Зарегистрироваться
                </Button>

                <Button
                  type="button"
                  onClick={form.handleSubmit(onSubmitWithConfirm)}
                  variant="outline"
                  className="w-full"
                >
                  Зарегистрироваться с подтверждением email
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
