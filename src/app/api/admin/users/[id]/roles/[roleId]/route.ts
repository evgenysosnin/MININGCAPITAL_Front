import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
// import { getServerToken } from '@/shared/lib/getServerToken'
import { logger } from '@/shared/lib/logger'

const routeName = 'Admin User Role'

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; roleId: string }> },
) {
  try {
    // const accessToken = await getServerToken()

    // if (!accessToken) {
    //   return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    // }

    const { id, roleId } = await params
    logger(routeName, 'Delete Start', { id, roleId })

    const response = await backendApi<components['schemas']['RoleSchema']>(
      `/backend/api/access/users/${id}/roles/${roleId}` as '/backend/api/access/users/{user_id}/roles/{role_id}',
      'DELETE',
      // undefined,
      // { Authorization: `Bearer ${accessToken}` },
    )

    logger(routeName, 'Delete Success', { userId: id, roleId })

    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Delete Error', { error })
    return NextResponse.json(
      { error: 'Ошибка при удалении роли пользователя' },
      { status: 500 },
    )
  }
}
