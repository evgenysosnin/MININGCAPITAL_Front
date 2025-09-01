import { cookies } from 'next/headers'
import { headers } from 'next/headers'
import { logger } from '@/shared/lib/logger'

const routeName = 'GetServerToken'

export const getServerToken = async (): Promise<string | undefined> => {
  const headersList = await headers()
  const authHeader = headersList.get('Authorization')

  logger(routeName, 'Checking headers', {
    hasAuthHeader: !!authHeader,
    headerStart: authHeader ? `${authHeader.slice(0, 10)}...` : 'none',
  })

  if (authHeader) {
    return authHeader.replace('Bearer ', '')
  }

  const cookieStore = await cookies()
  const allCookies = cookieStore.getAll()

  logger(routeName, 'Checking cookies', {
    availableCookies: allCookies.map((c) => c.name),
    hasAccessToken: !!cookieStore.get('accessToken'),
  })

  const tokenFromCookie = cookieStore.get('accessToken')?.value

  if (tokenFromCookie) {
    logger(routeName, 'Found token in cookies', { tokenStart: `${tokenFromCookie.slice(0, 4)}...` })
    return tokenFromCookie
  }

  return undefined
}
