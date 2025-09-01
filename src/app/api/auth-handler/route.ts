import { backendApi } from '@/shared/api/backendApi'
import { logger } from '@/shared/lib/logger'
import { components } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const routeName = 'Auth Handler'

export async function POST(request: Request) {
  try {
    const body: { authCode: string } = await request.json()
    const cookieStore = await cookies()
    const authKeyCookie = cookieStore.get('authKey')
    logger(routeName, 'Start', { authKeyCookie, authCode: body.authCode })

    if (!authKeyCookie) {
      return NextResponse.json({ error: 'Отсутствует ключ авторизации' }, { status: 401 })
    }

    const requestBody: components['schemas']['AuthSchema'] = {
      authKey: authKeyCookie.value,
      authCode: body.authCode,
    }

    const response = await backendApi<components['schemas']['TokenSchema']>(
      '/backend/api/access/auth',
      'POST',
      requestBody,
      { 'Content-Type': 'application/json' },
    )

    cookieStore.set('accessToken', response.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })

    cookieStore.set('refreshToken', response.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })

    logger(routeName, 'Success')
    cookieStore.delete('authKey')

    return NextResponse.json({ ok: true })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при авторизации' }, { status: 500 })
  }
}
