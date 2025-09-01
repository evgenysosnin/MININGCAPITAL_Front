'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { Text } from '@/shared/ui/components/typography'
import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useProfile } from '@/shared/store/profileStore'
import { Button } from '@/shared/ui/components/button'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'

const EmailChangeSuccessContent = () => {
  const { push, replace } = useRouter()
  const searchParams = useSearchParams()
  const { setProfile, email: profileEmail } = useProfile()
  const email = searchParams.get('email')

  useEffect(() => {
    if (email) {
      setProfile({ email })

      // Очищаем URL от параметров после применения
      replace('/profile/email-change-success')
    }
  }, [email, setProfile, replace])

  return (
    <div className="flex items-center justify-center min-w-[50%]">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader>
          <CardTitle className="text-center">Email успешно изменён</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4">
          <Text className="text-center">
            Ваш email был успешно изменён на {email ?? profileEmail}
          </Text>

          <Button onClick={() => push('/profile')} className="w-full">
            Вернуться в профиль
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

export default function EmailChangeSuccess() {
  return (
    <SuspenseLoader>
      <EmailChangeSuccessContent />
    </SuspenseLoader>
  )
}
