import { backendApi } from '@/shared/api/backendApi'
import { getServerToken } from '@/shared/lib/getServerToken'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Profile \ Update'

export async function PATCH(request: Request) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const response = await backendApi<
      components['schemas']['app__access__schemas__user__UserSchema']
    >('/backend/api/access/profile', 'PATCH', await request.json(), {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    })

    logger(routeName, 'Success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось обновить профиль' }, { status: 500 })
  }
}
