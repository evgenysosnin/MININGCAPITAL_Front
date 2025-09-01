'use client'
import { useState } from 'react'
import { Button } from '@/shared/ui/components/button'
import { Loader } from '@/shared/ui/components/loader'
import { toast } from 'sonner'
import { components } from '@/shared/models/api/types'

type ResentEmailConfirmButtonProps = {
  email: string
}

export const ResentEmailConfirmButton = ({ email }: ResentEmailConfirmButtonProps) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleResent = async () => {
    try {
      setIsLoading(true)

      const body: Omit<components['schemas']['RegisterResendEmailSchema'], 'env'> = {
        email
      }

      const respones = await fetch('/api/register-confirm/resend', {
        method: 'POST',
        body: JSON.stringify(body),
        headers: { 'Content-Type': 'application/json' },
      })

      if (!respones.ok) {
        throw new Error('Не удалось отправить письмо подтверждения')
      }

      toast.success('Письмо с подтверждением отправлено')
    } catch (error) {
      console.error(error)
      toast.error('Не удалось отправить письмо подтверждения')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button variant="secondary" onClick={handleResent} disabled={isLoading} className="gap-2">
      {isLoading && <Loader />}
      Отправить письмо подтверждения повторно
    </Button>
  )
}
