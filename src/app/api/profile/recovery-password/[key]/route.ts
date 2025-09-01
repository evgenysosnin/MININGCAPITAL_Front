import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Profile \ Recovery Password [key]'

export async function POST(request: Request) {
  try {
    const body: components['schemas']['RecoveryPasswordUserSchema'] = await request.json()
    const { password } = body
    const url = new URL(request.url)
    const key = url.pathname.split('/').pop()
    logger(routeName, 'Start', { key, password })
    const requestBody: components['schemas']['RecoveryPasswordUserSchema'] = { password }

    const response = await backendApi<components['schemas']['TokenSchema']>(
      `/backend/api/access/confirm/recovery-password/${key}` as '/backend/api/access/confirm/recovery-password/{key_confirm}',
      'POST',
      requestBody,
    )

    logger(routeName, 'Success, setting cookies...')

    const cookieStore = await cookies()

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

    return NextResponse.json({ ok: true })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при восстановлении пароля' }, { status: 500 })
  }
}
