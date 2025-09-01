'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { Text } from '@/shared/ui/components/typography'
import { Loader } from '@/shared/ui/components/loader'
import { toast } from 'sonner'
import { Button } from '@/shared/ui/components/button'
import { Input } from '@/shared/ui/components/input'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/shared/ui/components/form'
import { useProfile } from '@/shared/store/profileStore'
import { components } from '@/shared/models/api/types'
import { ArrowBigLeft } from 'lucide-react'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'

const authCodeSchema = z.object({
  authCode: z
    .string()
    .min(6, 'Код должен содержать 6 символов')
    .max(6, 'Код должен содержать 6 символов'),
})

type AuthCodeForm = z.infer<typeof authCodeSchema>

function LoginConfirmContent() {
  const setProfile = useProfile((state) => state.setProfile)

  const { push, back } = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<AuthCodeForm>({
    resolver: zodResolver(authCodeSchema),
    defaultValues: { authCode: '' },
  })

  // TODO add button go back to login
  const onSubmit = async (values: AuthCodeForm) => {
    setIsLoading(true)

    try {
      const body: Omit<components['schemas']['AuthSchema'], 'authKey'> = {
        authCode: values.authCode
      }

      const response = await fetch('/api/auth-handler', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        throw new Error('Не удалось подтвердить авторизацию')
      }

      const profileInfo: components['schemas']['app__access__schemas__user__UserSchema'] = await (
        await fetch('/api/profile/get', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        })
      ).json()

      if (!profileInfo) {
        throw new Error('Не удалось получить данные профиля')
      }

      setProfile({
        email: profileInfo.email,
        firstName: profileInfo.firstName,
        lastName: profileInfo.lastName,
        middleName: profileInfo.middleName,
      })

      toast.success('Вход подтвержден. Добро пожаловать!')
      push('/')
    } catch (error) {
      console.error(error)
      toast('Ошибка при подтверждении авторизации', {
        action: {
          label: 'Вернуться',
          onClick: back,
        },
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader className="flex justify-between gap-2 flex-row">
          <Button variant="outline" onClick={back}>
            <ArrowBigLeft />
          </Button>

          <CardTitle className="text-center">Введите код подтверждения</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Text>Введите код, отправленный на ваш email</Text>

                <FormField
                  control={form.control}
                  name="authCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          {...field}
                          type="text"
                          maxLength={6}
                          placeholder="Введите код"
                          className="text-center text-xl tracking-wider"
                          disabled={isLoading}
                          autoComplete="one-time-code"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={isLoading}>
                {isLoading ? <Loader className="mr-2" /> : null}
                Подтвердить
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function LoginConfirm() {
  return (
    <SuspenseLoader>
      <LoginConfirmContent />
    </SuspenseLoader>
  )
}
