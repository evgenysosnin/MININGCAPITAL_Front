import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'
import { logger } from '@/shared/lib/logger'
import { Role } from '@/shared/models/constants'

const routeName = 'Profile Store'

export type Profile = {
  id: number
  email: string
  firstName: string | null
  lastName: string | null
  middleName: string | null
  role: Role
}

type ProfileStore = {
  id: number
  email: string
  firstName: string | null
  lastName: string | null
  middleName: string | null
  role: Role
  balance: number
  currency: string
  setProfile: (profile: Partial<Profile>) => void
  setBalance: (balance: number) => void
  clear: () => void
  syncRole: () => Promise<void>
}

const initialProfile = {
  id: 0,
  balance: 12312420,
  currency: 'RUB',
  email: '',
  firstName: null,
  lastName: null,
  middleName: null,
  role: 'user' as const,
}

export const useProfile = create<ProfileStore>()(
  subscribeWithSelector(
    persist(
      (set) => ({
        ...initialProfile,

        setProfile: (profile: Partial<Profile>) =>
          set((state) => ({
            ...state,
            id: profile.id ?? state.id,
            firstName: profile.firstName ?? state.firstName,
            lastName: profile.lastName ?? state.lastName,
            middleName: profile.middleName ?? state.middleName,
            email: profile.email ?? state.email,
            role: profile.role ?? state.role,
          })),

        setBalance: (balance: number) => set(() => ({ balance })),

        clear: () =>
          set({
            ...initialProfile,
          }),

        syncRole: async () => {
          try {
            const response = await fetch('/api/profile/role')

            if (!response.ok) {
              logger(routeName, 'Failed to fetch role', { status: response.status })
              return
            }

            const jwtBody = await response.json()
            logger(routeName, 'Setting role from API', { jwtBody })

            // TODO: роллей может быть массив. Берём первую. При смене не забывать удалять
            set((state) => ({ ...state, role: jwtBody.roles[0] }))
          } catch (error) {
            logger(routeName, 'Error fetching role', { error })
          }
        },
      }),
      {
        name: 'profile-storage',
      },
    ),
  ),
)

// Создаем канал для синхронизации
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  const channel = new BroadcastChannel('profile-sync')
  let isUpdatingFromMessage = false

  type SyncedState = Pick<
    ProfileStore,
    'balance' | 'currency' | 'email' | 'firstName' | 'lastName' | 'middleName' | 'role'
  >

  // Отправляем обновления другим вкладкам
  useProfile.subscribe((state) => {
    // Пропускаем отправку, если обновление пришло от другой вкладки
    if (isUpdatingFromMessage) return

    const dataToSync: SyncedState = {
      balance: state.balance,
      currency: state.currency,
      email: state.email,
      firstName: state.firstName,
      lastName: state.lastName,
      middleName: state.middleName,
      role: state.role,
    }

    channel.postMessage(dataToSync)
  })

  // Получаем обновления от других вкладок
  channel.onmessage = (event) => {
    const newState = event.data as SyncedState
    const currentState = useProfile.getState()

    const hasChanges = Object.entries(newState).some(
      ([key, value]) => currentState[key as keyof SyncedState] !== value,
    )

    if (hasChanges) {
      isUpdatingFromMessage = true
      useProfile.setState((state) => ({
        ...state,
        ...newState,
      }))
      isUpdatingFromMessage = false
    }
  }
}
