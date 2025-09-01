import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { isTokenExpired, decodeToken, TokenPayload } from '@/shared/lib/jwt'
import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { logger } from '@/shared/lib/logger'
import { Role } from './shared/models/constants'

const routeName = 'Middleware'

const PUBLIC_ROUTES = [
  '/auth',
  '/api/login',
  '/api/register',
  '/api/auth-handler',
  '/api/login-two-factor',
  '/api/profile/recovery-password',
  '/profile/recovery-password',
]

const ROLE_ACCESS_MAP: Record<string, Role[]> = {
  '/admin': ['admin'],
  // '/sales': ['admin', 'sales'],
  // '/support': ['admin', 'support'],
  // По умолчанию все пути доступны всем ролям
  '*': ['admin', 'sales', 'support', 'user'],
}

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
}

function getRolesForPath(path: string): Role[] {
  const matchingPath = Object.keys(ROLE_ACCESS_MAP).find(
    (routePath) => path.startsWith(routePath) && routePath !== '*',
  )
  return matchingPath ? ROLE_ACCESS_MAP[matchingPath] : ROLE_ACCESS_MAP['*']
}

function hasAccess(userRoles: Role[], requiredRoles: Role[]): boolean {
  return userRoles.some((role) => requiredRoles.includes(role))
}

export async function middleware(request: NextRequest) {
  const requestUrl = new URL(request.url)

  // Логируем только API запросы
  if (requestUrl.pathname.startsWith('/api')) {
    logger(routeName, 'Request details', {
      url: request.url,
      method: request.method,
      pathname: requestUrl.pathname,
      headers: Object.fromEntries(request.headers.entries()),
    })
  }

  // FIXME: requestUrl.pathname === '/' не делает ошибок?
  if (
    PUBLIC_ROUTES.some((route) => requestUrl.pathname.startsWith(route))
  ) {
    return NextResponse.next()
  }

  const accessToken = request.cookies.get('accessToken')?.value
  const refreshToken = request.cookies.get('refreshToken')?.value

  logger(routeName, 'Tokens from cookies', {
    accessToken: `${accessToken?.slice(0, 4)}...`,
    refreshToken: `${refreshToken?.slice(0, 4)}...`,
    cookieDetails: {
      allCookies: request.cookies.getAll().map(({ name }) => name),
      domain: requestUrl.hostname,
      isSecure: process.env.NODE_ENV === 'production',
      fullUrl: request.url,
    },
  })

  if (!accessToken || !refreshToken) {
    if (requestUrl.pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    // return NextResponse.redirect(new URL('/auth/login?isAuth=false', request.url))
    return NextResponse.redirect(new URL(`/auth/login?isAuth=false&it-was=${requestUrl.pathname}`, request.url))
    // return NextResponse.next()
  }

  try {
    let currentAccessToken = accessToken
    let tokenPayload: TokenPayload | null = null

    if (isTokenExpired(accessToken)) {
      logger(routeName, 'Access token expired, refreshing...')

      const response = await backendApi<components['schemas']['TokenSchema']>(
        '/backend/api/access/refresh',
        'POST',
        {
          refresh_token: refreshToken,
        },
      )

      currentAccessToken = response.access_token
      tokenPayload = decodeToken(currentAccessToken)

      const newResponse = NextResponse.next()
      newResponse.cookies.set('accessToken', response.access_token, {
        ...COOKIE_OPTIONS,
        domain: requestUrl.hostname,
      })
      newResponse.cookies.set('refreshToken', response.refresh_token, {
        ...COOKIE_OPTIONS,
        domain: requestUrl.hostname,
      })

      logger(routeName, 'Token refreshed and cookies updated')
    } else {
      tokenPayload = decodeToken(currentAccessToken)
    }

    if (!tokenPayload || !tokenPayload.roles) {
      throw new Error('Invalid token payload')
    }

    const requiredRoles = getRolesForPath(requestUrl.pathname)

    if (!hasAccess(tokenPayload.roles, requiredRoles)) {
      logger(routeName, 'Access denied', {
        userRoles: tokenPayload.roles,
        requiredRoles,
        path: requestUrl.pathname,
      })

      if (requestUrl.pathname.startsWith('/api/')) {
        return NextResponse.json({ error: 'Доступ запрещен' }, { status: 403 })
      }

      return NextResponse.redirect(new URL('/', request.url))
    }

    const requestHeaders = new Headers(request.headers)
    requestHeaders.set('Authorization', `Bearer ${currentAccessToken}`)

    const newRequest = new Request(request.url, {
      method: request.method,
      headers: requestHeaders,
      body: request.body,
    })

    const response = NextResponse.next({
      request: newRequest,
    })

    response.headers.set('x-middleware-cache', 'no-cache')

    logger(routeName, 'Response details', {
      url: request.url,
      method: request.method,
      status: response.status,
    })

    return response
  } catch (error) {
    logger(routeName, 'Error in middleware', { error })
    if (requestUrl.pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Ошибка авторизации' }, { status: 401 })
    }
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
}

// Указываем для каких путей срабатывает middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
