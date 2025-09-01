import { components, paths } from '@/shared/models/api/types'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Login'

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    logger(routeName, 'Start', body)

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL

    if (!backendUrl) {
      throw new Error('env BACKEND_URL is not set')
    }

    const formData = new URLSearchParams()
    Object.entries(body).forEach(([key, value]) => {
      formData.append(key, String(value))
    })

    const path: keyof paths = '/backend/api/access/login'

    const response = await fetch(`${backendUrl}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },

      body: formData.toString(),
      credentials: 'include'
    })


    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: components['schemas']['TokenSchema'] = await response.json()

    if (!data.access_token || !data.refresh_token) {
      throw new Error('Invalid token response')
    }

    const cookieStore = await cookies()
    logger(routeName, 'Setting cookies...')
    cookieStore.set('accessToken', data.access_token, COOKIE_OPTIONS)
    cookieStore.set('refreshToken', data.refresh_token, COOKIE_OPTIONS)
    logger(routeName, 'Success')
    return NextResponse.json({ success: true })
  } catch (error) {
    logger(routeName, 'Error', { error })

    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: error.message === 'Invalid token response' ? 500 : 401 }
      )
    }

    return NextResponse.json(
      { error: 'Неверные учетные данные' },
      { status: 401 }
    )
  }
}
