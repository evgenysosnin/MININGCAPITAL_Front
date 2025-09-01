'use client'
import { useProfile } from '@/shared/store/profileStore'
import { Button } from '@/shared/ui/components/button'
import { H2, H4 } from '@/shared/ui/components/typography'
import { useRouter } from 'next/navigation'
import { ProfileSettingForm } from '@/features/profile/setting-form'
import { ProfileChangeEmailForm } from '@/features/profile/request-change-email'
import { ChangePasswordForm } from '@/features/profile/change-password'
// import { ChangeRoleForm } from '@/features/profile/change-profile-role'
import { useState } from 'react'
import { SuspenseLoader } from '@/shared/ui/components/suspense-loader'
import { useCartStore } from '@/shared/store/cartStore'
const ProfileContent = () => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { email, clear: clearProfileStore } = useProfile()
  const { clearCart } = useCartStore()

  const handleLogout = async () => {
    setIsLoading(true)
    try {
      await fetch('/api/logout', { method: 'POST' })
    } catch (error) {
      console.error(error)
    }

    clearProfileStore()
    clearCart()
    router.push('/auth/login')
    setIsLoading(false)
  }

  return (
    <div className="flex gap-3 flex-col min-w-[50%]">
      <div className="flex justify-between">
        <div className="flex items-center gap-2">
          <H2>Профиль</H2>
        </div>

        {email && (
          <Button onClick={handleLogout} color="danger" variant="destructive" disabled={isLoading}>
            Выйти
          </Button>
        )}
      </div>

      {email ? (
        <div className="flex flex-col gap-4">
          {/* <ChangeRoleForm /> */}
          <ProfileSettingForm />
          <ProfileChangeEmailForm />
          <ChangePasswordForm />
        </div>
      ) : (
        <div className="flex flex-col gap-2 max-w-sm">
          <H4>Вы не авторизованы</H4>
          <Button onClick={() => router.push('auth/login')}>Войти</Button>
          <Button onClick={() => router.push('auth/register')}>Зарегистрироваться</Button>
        </div>
      )}
    </div>
  )
}

export default function Profile() {
  return (
    <SuspenseLoader>
      <ProfileContent />
    </SuspenseLoader>
  )
}
