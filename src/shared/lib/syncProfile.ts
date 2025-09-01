import { Profile } from '@/shared/store/profileStore'
import { logger } from '@/shared/lib/logger'
import { components } from '@/shared/models/api/types'

const routeName = 'Sync profile helper'

export const syncProfileStore = async (
  setProfile: (profile: Profile) => void,
  syncRole: () => Promise<void>,
) => {
  try {
    logger(routeName, 'Start')

    const response = await fetch('/api/profile/get', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })

    if (!response) {
      throw new Error('Не удалось получить данные профиля')
    }

    const profileData: components['schemas']['app__access__schemas__user__UserSchema'] =
      await response.json()
    logger(routeName, 'Success', profileData)

    // Set profile without role, than run `syncRole`
    setProfile({
      id: profileData.id,
      email: profileData.email,
      firstName: profileData.firstName ?? null,
      lastName: profileData.lastName ?? null,
      middleName: profileData.middleName ?? null,
    } as Profile)

    await syncRole()
  } catch (error) {
    logger(routeName, 'Error', { error })
  }
}
