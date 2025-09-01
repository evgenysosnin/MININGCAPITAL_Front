import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { getServerToken } from '@/shared/lib/getServerToken'
import { logger } from '@/shared/lib/logger'

const routeName = 'Admin User Roles'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // const accessToken = await getServerToken()

    // if (!accessToken) {
    //   return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    // }

    const { id } = await params
    logger(routeName, 'Start', { id })

    const response = await backendApi<components['schemas']['RoleSchema'][]>(
      `/backend/api/access/users/${id}/roles` as '/backend/api/access/users/{user_id}/roles',
      'GET',
      // undefined,
      // { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Success', { userId: id })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при получении ролей пользователя' }, { status: 500 })
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    const requestBody: components['schemas']['NewUserRoleSchema'] = {
      roleId: body.roleId,
    }

    logger(routeName, 'Post Start', { id, body })

    const response = await backendApi<components['schemas']['ResponseStatusSchema']>(
      `/backend/api/access/users/${id}/roles` as '/backend/api/access/users/{user_id}/roles',
      'POST',
      requestBody,
      { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Post Success', { userId: id })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Post Error', { error })
    return NextResponse.json({ error: 'Ошибка при добавлении роли пользователю' }, { status: 500 })
  }
}
