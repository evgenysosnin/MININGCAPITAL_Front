import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
// import { getServerToken } from '@/shared/lib/getServerToken'
import { logger } from '@/shared/lib/logger'

const routeName = 'Admin User Details'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // const accessToken = await getServerToken()

    // if (!accessToken) {
    //   return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    // }

    const { id } = await params
    logger(routeName, 'Start', { id })

    const response = await backendApi<components['schemas']['ListUsersSchema']>(
      `/backend/api/access/users/${id}` as '/backend/api/access/users/{user_id}',
      'GET',
      // undefined,
      // { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success', { email: response.email })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Ошибка при получении информации о пользователе' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // const accessToken = await getServerToken()

    // if (!accessToken) {
    // return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    // }

    const { id } = await params
    logger(routeName, 'Delete Start', { id })

    await backendApi(
      `/backend/api/access/users/${id}` as '/backend/api/access/users/{user_id}',
      'DELETE',
      // undefined,
      // { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Delete Success', { id })

    return new Response(null, { status: 204 })
  } catch (error) {
    logger(routeName, 'Delete Error', { error })
    return NextResponse.json({ error: 'Ошибка при удалении пользователя' }, { status: 500 })
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // const accessToken = await getServerToken()

    // if (!accessToken) {
    //   return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    // }

    const { id } = await params
    const body = await request.json()
    logger(routeName, 'Patch Start', { id, body })

    const response = await backendApi<components['schemas']['ListUsersSchema']>(
      `/backend/api/access/users/${id}` as '/backend/api/access/users/{user_id}',
      'PATCH',
      body,
      // { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Patch Success', { email: response.email })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Patch Error', { error })
    return NextResponse.json(
      { error: 'Ошибка при обновлении информации о пользователе' },
      { status: 500 },
    )
  }
}
