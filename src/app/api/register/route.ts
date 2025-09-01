import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Register'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password } = body
    logger(routeName, 'Start', { email, password })

    const response = await backendApi<components['schemas']['TokenSchema']>(
      '/backend/api/access/register',
      'POST',
      { email, password },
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
    return NextResponse.json({ error: 'Не удалось зарегистрироваться' }, { status: 401 })
  }
}
