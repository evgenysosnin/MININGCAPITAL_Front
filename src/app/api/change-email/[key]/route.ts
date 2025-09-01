import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { getServerToken } from '@/shared/lib/getServerToken'
import { logger } from '@/shared/lib/logger'

const routeName = 'Change Email'

export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  try {
    const accessToken = await getServerToken()

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const { key } = await params
    logger(routeName, 'Start', { key })

    const response = await backendApi<
      components['schemas']['app__access__schemas__user__UserSchema']
    >(
      `/backend/api/access/confirm/change-email/${key}` as '/backend/api/access/confirm/change-email/{key_confirm_email}',
      'POST',
      undefined,
      { Authorization: `Bearer ${accessToken}` },
    )

    if (!response.email) {
      throw new Error()
    }

    logger(routeName, 'Success', { email: response.email })

    return NextResponse.redirect(
      new URL(`/profile/email-change-success?email=${response.email}`, request.url),
    )
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при подтверждении смены email' }, { status: 500 })
  }
}
