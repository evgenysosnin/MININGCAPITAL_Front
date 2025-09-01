import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Commodities'

export async function GET() {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start GET')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const response = await backendApi<components['schemas']['CommoditySchema'][]>(
      '/backend/api/marketplace/commodities/',
      'GET',
      undefined,
      {
        Authorization: `Bearer ${accessToken}`,
      },
    )

    logger(routeName, 'Success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось получить список товаров' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start POST')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const body = await request.json()
    logger(routeName, 'Start POST', { body })

    const response = await backendApi<components['schemas']['CommoditySchema']>(
      '/backend/api/marketplace/commodities/',
      'POST',
      body,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось создать товар' }, { status: 500 })
  }
}
