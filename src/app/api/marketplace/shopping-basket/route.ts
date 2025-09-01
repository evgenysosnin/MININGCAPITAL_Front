import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Shopping Basket'
const BASE_URL = '/backend/api/marketplace/shopping-basket/' as const

export async function GET(request: NextRequest) {
  try {
    logger(routeName, 'Start GET')

    const accessToken = await getServerToken()

    if (!accessToken) {
      logger(routeName, 'No token found')
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const page = searchParams.get('page')
    const pageSize = searchParams.get('page_size')

    // Передаем параметры пагинации через query параметры
    const params: Record<string, string | number | boolean> = {}

    if (page) {
      params.page = parseInt(page)
    }
    if (pageSize) {
      params.page_size = parseInt(pageSize)
    }

    logger(routeName, 'Making request to backend', {
      params,
      url: BASE_URL,
      headers: { Authorization: `Bearer ${accessToken.slice(0, 10)}...` }
    })

    const response = await backendApi<components['schemas']['CommoditiesInShoppingBasketSchema'][]>(
      BASE_URL,
      'GET',
      params,
      { Authorization: `Bearer ${accessToken}` }
    )

    logger(routeName, 'Success', {
      itemsCount: response.length,
      items: response.map(item => ({
        id: item.id,
        commodityId: item.commodity.id,
        title: item.commodity.title
      }))
    })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    })

    // Проверяем тип ошибки для более точного ответа
    if (error instanceof Error && error.message.includes('401')) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    return NextResponse.json(
      { error: 'Не удалось получить корзину' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    logger(routeName, 'Start POST')
    const accessToken = await getServerToken()

    logger(routeName, 'Token check', {
      hasToken: !!accessToken,
      tokenStart: accessToken ? `${accessToken.slice(0, 10)}...` : 'none'
    })

    if (!accessToken) {
      logger(routeName, 'No token found')
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const body = await request.json()
    logger(routeName, 'Request body', { body })

    const response = await backendApi<components['schemas']['CommoditiesInShoppingBasketSchema']>(
      BASE_URL,
      'POST',
      body,
      { Authorization: `Bearer ${accessToken}` }
    )

    logger(routeName, 'Success', { response })
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    })

    if (error instanceof Error && error.message.includes('401')) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    return NextResponse.json(
      { error: 'Не удалось добавить товар в корзину' },
      { status: 500 }
    )
  }
}
