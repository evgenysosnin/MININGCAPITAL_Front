import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Issues'

export async function GET(request: NextRequest) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start GET')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const page = searchParams.get('page')
    const pageSize = searchParams.get('page_size')
    logger(routeName, 'Start GET', { page, pageSize })

    const response = await backendApi<components['schemas']['IssueSchema'][]>(
      '/backend/api/issues/',
      'GET',
      undefined,
      {
        Authorization: `Bearer ${accessToken}`,
        ...(page ? { page: page, page_size: pageSize || '10' } : {}),
      }
    )

    logger(routeName, 'Success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось получить список обращений' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start POST')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const body = await request.json()
    logger(routeName, 'Start POST', { body })



    const response = await backendApi<components['schemas']['IssueSchema']>(
      '/backend/api/issues/',
      'POST',
      body,
      {
        Authorization: `Bearer ${accessToken}`,
      }
    )

    logger(routeName, 'Success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось создать обращение' },
      { status: 500 }
    )
  }
}
