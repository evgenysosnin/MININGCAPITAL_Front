import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Commodities'

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    const { id } = await params

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const body = await request.json()
    logger(routeName, 'Start PATCH', { body })

    const response = await backendApi<components['schemas']['CommoditySchema']>(
      `/backend/api/marketplace/commodities/${id}` as '/backend/api/marketplace/commodities/{commodity_id}',
      'PATCH',
      body,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Patch success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось обновить товар' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const accessToken = await getServerToken()
    const { id } = await params
    logger(routeName, 'Start DELETE', { id })

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const response = await backendApi<components['schemas']['CommoditySchema']>(
      `/backend/api/marketplace/commodities/${id}` as '/backend/api/marketplace/commodities/{commodity_id}',
      'DELETE',
      undefined,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Delete success', response)
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось удалить товар' }, { status: 500 })
  }
}
