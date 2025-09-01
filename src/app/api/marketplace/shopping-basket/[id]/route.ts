import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Shopping Basket Delete'

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start DELETE')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const cartItemId = (await params).id
    logger(routeName, 'Start DELETE', { cartItemId })

    const response = await backendApi<components['schemas']['ResponseStatusSchema']>(
      `/backend/api/marketplace/shopping-basket/${cartItemId}` as `/backend/api/marketplace/shopping-basket/{shopping_basket_commodity_id}`,
      'DELETE',
      undefined,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось удалить товар из корзины' }, { status: 500 })
  }
}
