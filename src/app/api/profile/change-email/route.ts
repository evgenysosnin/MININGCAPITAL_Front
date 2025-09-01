import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { isNodeEnvironment } from '@/shared/guards/node-environment'
import { getServerToken } from '@/shared/lib/getServerToken'
import { logger } from '@/shared/lib/logger'

const routeName = 'Profile \ Change Email'

export async function POST(request: Request) {
  try {
    const accessToken = await getServerToken()

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    if (!process.env.NODE_ENVIRONMENT) {
      throw new Error('NODE_ENVIRONMENT is not set')
    }

    if (!isNodeEnvironment(process.env.NODE_ENVIRONMENT)) {
      throw new Error('NODE_ENVIRONMENT incorrect')
    }

    const body = await request.json()
    const { email } = body
    logger(routeName, 'Start', { email })
    const requestBody: components['schemas']['ChangeEmailUserSchema'] = {
      email,
      env: process.env.NODE_ENVIRONMENT,
    }

    const response = await backendApi<components['schemas']['ResponseStatusSchema']>(
      '/backend/api/access/change-email',
      'POST',
      requestBody,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success')

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при изменении email' }, { status: 500 })
  }
}
