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
import { syncProfileStore } from '@/shared/lib/syncProfile'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'
import { components } from '@/shared/models/api/types'

const formSchema = z.object({ email: z.string().email() })
type FormValues = z.infer<typeof formSchema>

const RecoveryPasswordFormContent = () => {
  const { email } = useProfile()
  const { setProfile, syncRole } = useProfile()
  const [isSuccess, setIsSuccess] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: email || '' },
  })

  // Обновляем форму при изменении данных в сторе
  useEffect(() => {
    form.reset({ email: email || '' })
  }, [form, email])

  // обработка успешного восстановления пароля
  useEffect(() => {
    const isSuccess = searchParams.get('success')

    if (isSuccess === 'true') {
      syncProfileStore(setProfile, syncRole)
      toast.success('Добро пожаловать!')
      router.replace('/')
    }
  }, [router, searchParams, setProfile, syncRole])

  const onSubmit = async (values: FormValues) => {
    try {
      const body: Omit<components['schemas']['EmailForRecoveryPasswordUserSchema'], 'env'> = {
        email: values.email,
      }

      const response = await fetch('/api/profile/recovery-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Не удалось запросить восстановление пароля')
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
    <Card isAnimated className="w-[440px]">
      <CardHeader>
        <CardTitle>Восстановить пароль</CardTitle>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Введите ваш емейл</FormLabel>
                  <FormControl>
                    <Input placeholder="Введите емейл" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Восстановить пароль
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export const RecoveryPasswordForm = () => {
  return (
    <SuspenseLoader>
      <RecoveryPasswordFormContent />
    </SuspenseLoader>
  )
}
