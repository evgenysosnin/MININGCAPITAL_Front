'use client'
import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { Text } from '@/shared/ui/components/typography'
import { useProfile } from '@/shared/store/profileStore'
import { ResentEmailConfirmButton } from '@/features/profile/resent-email-confirm-button'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'
import { syncProfileStore } from '@/shared/lib/syncProfile'
import { toast } from 'sonner'

function RegisterConfirmContent() {
  const [email, setEmail] = useState('')
  const { push, replace } = useRouter()
  const searchParams = useSearchParams()
  const { syncRole, setProfile } = useProfile()


  // handle after confirmed
  useEffect(() => {
    const isEmailConfirmed = searchParams.get('isEmailConfirmed')

    if (isEmailConfirmed === 'true') {
      syncProfileStore(setProfile, syncRole).then(() => {
        toast.success('Емейл подтвержден')
        push('/profile')
      })
    }

  }, [push, setProfile, syncRole, searchParams])

  // take email from register form
  useEffect(() => {
    const queryParamsEmail = searchParams.get('email')
    if (queryParamsEmail) {
      setEmail(decodeURIComponent(queryParamsEmail))
    }

    replace('/auth/register/confirm')
  }, [searchParams, replace])

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md" isAnimated>
        <CardHeader>
          <CardTitle className="text-center">Подтверждение регистрации</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col items-center gap-4">
          <Text>Проверьте письмо на почте</Text>

          <div>
            <Text>{email}</Text>
          </div>

          <ResentEmailConfirmButton email={email} />
        </CardContent>
      </Card>
    </div>
  )
}

export default function RegisterConfirm() {
  return (
    <SuspenseLoader>
      <RegisterConfirmContent />
    </SuspenseLoader>
  )
}
