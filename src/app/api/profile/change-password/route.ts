import { backendApi } from '@/shared/api/backendApi'
import { getServerToken } from '@/shared/lib/getServerToken'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Profile \ Change Password'

export async function POST(request: Request) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const body = await request.json()
    logger(routeName, 'Start', { body })
    const requestBody: components['schemas']['ChangePasswordSchema'] = {
      password: body.password,
      newPassword: body.newPassword,
    }

    const response = await backendApi<
      components['schemas']['app__access__schemas__user__UserSchema']
    >('/backend/api/access/change-password', 'POST', requestBody, {
      Authorization: `Bearer ${accessToken}`,
    })

    logger(routeName, 'Success')

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при смене пароля' }, { status: 500 })
  }
}
