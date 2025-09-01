import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Admin Users List'

export async function GET(request: NextRequest) {
  try {
    const accessToken = await getServerToken()

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    logger(routeName, 'Start')

    const queryParams = new URL(request.url).searchParams

    const response = await backendApi<components['schemas']['ListUsersSchema'][]>(
      '/backend/api/access/users/',
      'GET',
      {
        page: queryParams.get('page') ?? 0,
        page_size: queryParams.get('page_size') ?? 10,
      },
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success', { count: response.length })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Ошибка при получении списка пользователей' },
      { status: 500 },
    )
  }
}
