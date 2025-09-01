import { NextResponse } from 'next/server'
import { getServerToken } from '@/shared/lib/getServerToken'
import { cookies } from 'next/headers'
import { logger } from '@/shared/lib/logger'
import { paths } from '@/shared/models/api/types'

const routeName = 'Logout'

export async function POST() {
  try {
    logger(routeName, 'Start')

    const accessToken = await getServerToken()

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const cookieStore = await cookies()
    cookieStore.delete('accessToken')
    cookieStore.delete('refreshToken')

    // await backendApi<components['schemas']['ResponseStatusSchema']>(
    //   '/backend/api/access/logout',
    //   'POST',
    //   undefined,
    //   {
    //     Authorization: `Bearer ${accessToken}`,
    //   },
    // )

    const path: keyof paths = '/backend/api/access/logout'

    await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
    })

    logger(routeName, 'Success, deleting cookies...')

    // // удаляем сессию
    // await backendApi<components['schemas']['ResponseStatusSchema']>(
    //   '/api/access/sessions/',
    //   'DELETE',
    //   undefined,
    //   {
    //     Authorization: `Bearer ${accessToken.value}`,
    //   },
    // )

    // console.log('Remove session done')

    return NextResponse.json({ ok: true })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Ошибка при выходе из системы' }, { status: 500 })
  }
}
