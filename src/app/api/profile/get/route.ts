import { backendApi } from '@/shared/api/backendApi'
import { getServerToken } from '@/shared/lib/getServerToken'
import { components } from '@/shared/models/api/types'
import { logger } from '@/shared/lib/logger'
import { NextResponse } from 'next/server'

const routeName = 'Profile \ Get'

export async function GET() {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }
    const response = await backendApi<
      components['schemas']['app__access__schemas__user__UserSchema']
    >('/backend/api/access/profile', 'GET', undefined, {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    })

    logger(routeName, 'Success')

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось получить данные профиля' }, { status: 500 })
  }
}
