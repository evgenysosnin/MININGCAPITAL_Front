import { Role } from '../models/constants'

export interface TokenPayload {
  sub: string
  roles: Role[]
  exp: number
  iat: number
  session_key: string
  user_id: number
}

function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    )
    return JSON.parse(jsonPayload)
  } catch {
    return null
  }
}

export function isTokenExpired(token: string): boolean {
  try {
    const decoded = parseJwt(token)
    if (!decoded || !decoded.exp) return true
    return Date.now() >= decoded.exp * 1000
  } catch {
    return true
  }
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    return parseJwt(token) as TokenPayload
  } catch {
    return null
  }
}
