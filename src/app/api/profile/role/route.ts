import { getServerToken } from '@/shared/lib/getServerToken'
import { decodeToken } from '@/shared/lib/jwt'
import { logger } from '@/shared/lib/logger'
import { NextResponse } from 'next/server'

const routeName = 'Profile \ Role'

export async function GET() {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const tokenPayload = decodeToken(accessToken)
    logger(routeName, 'Success', { tokenPayload: tokenPayload })

    return NextResponse.json({ roles: tokenPayload?.roles })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось получить роль пользователя' }, { status: 500 })
  }
}
