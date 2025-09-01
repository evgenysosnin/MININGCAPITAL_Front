import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Register Confirm [key]'

export async function GET(request: NextRequest, { params }: { params: Promise<{ key: string }> }) {
  try {
    const key = (await params).key
    logger(routeName, 'Start', { key })

    const response = await backendApi<components['schemas']['TokenSchema']>(
      `/backend/api/access/confirm/register/${key}` as '/backend/api/access/confirm/register/{key_confirm}',
      'POST',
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

    return NextResponse.redirect(new URL('/auth/register/confirm?isEmailConfirmed=true', request.url))
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при подтверждении регистрации' }, { status: 500 })
  }
}
