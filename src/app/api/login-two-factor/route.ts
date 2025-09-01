import { backendApi } from '@/shared/api/backendApi'
import { logger } from '@/shared/lib/logger'
import { ErrorResponseType } from '@/shared/models/api/nextRoutes'
import { components } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

const routeName = 'Login Two Factor'

type Response = {
  redirectUrl: string
}

export async function POST(request: Request): Promise<NextResponse<Response | ErrorResponseType>> {
  try {
    const body = await request.json()
    const { email, password } = body
    logger(routeName, 'Start', { email, password })

    const response: components['schemas']['AuthEndPointSchema'] = await backendApi(
      '/backend/api/access/login-two-factor',
      'POST',

      {
        username: email,
        password,
      },

      { 'Content-Type': 'application/x-www-form-urlencoded' },
    )

    if (!response.authKey) {
      throw new Error('authKey is not set')
    }

    logger(routeName, 'Backend response success. Setting cookie...', { authKey: response.authKey })
    const cookieStore = await cookies()

    cookieStore.set('authKey', response.authKey, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 300,
    })

    return NextResponse.json({
      redirectUrl: '/auth/login/confirm'
    }, { status: 200 })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ message: 'Неверный email или пароль' }, { status: 500 })
  }
}
