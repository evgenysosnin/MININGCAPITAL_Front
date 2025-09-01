import { paths } from '@/shared/models/api/types'
type HttpMethod = 'POST' | 'GET' | 'DELETE' | 'PATCH' | 'PUT'

export const backendApi = async <T>(
  path: keyof paths,
  method: HttpMethod,
  body?: Record<string, string | number | boolean>,
  headers: Record<string, string> = {},
): Promise<T> => {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL

  if (!backendUrl) {
    throw new Error('env BACKEND_URL is not set')
  }

  const finalHeaders = {
    'Content-Type': headers['Content-Type'] || 'application/json',
    ...headers,
  }

  let url = `${backendUrl}${path}`

  if (method === 'GET' && body) {
    const searchParams = new URLSearchParams()
    Object.entries(body).forEach(([key, value]) => {
      searchParams.append(key, String(value))
    })
    const queryString = searchParams.toString()
    if (queryString) {
      url += `?${queryString}`
    }
  }

  const requestConfig: RequestInit = {
    method,
    headers: finalHeaders,
    credentials: 'include',
  }

  if (method !== 'GET' && body) {
    if (finalHeaders['Content-Type'] === 'application/x-www-form-urlencoded') {
      const formData = new URLSearchParams()
      Object.entries(body).forEach(([key, value]) => {
        formData.append(key, String(value))
      })
      requestConfig.body = formData.toString()
    } else {
      requestConfig.body = JSON.stringify(body)
    }
  }

  const response = await fetch(url, requestConfig)

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(
      `API Error: ${response.statusText}${
        errorData?.detail ? ` - ${JSON.stringify(errorData.detail)}` : ''
      }`
    )
  }

  return response.json()
}
