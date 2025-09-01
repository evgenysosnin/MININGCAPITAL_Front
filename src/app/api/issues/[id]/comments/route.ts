import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Issue Comments'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start GET')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const issueId = parseInt((await params).id)
    const searchParams = request.nextUrl.searchParams
    const page = searchParams.get('page')
    const pageSize = searchParams.get('page_size')

    logger(routeName, 'Start GET', { issueId, page, pageSize })

    const response = await backendApi<components['schemas']['IssueCommentSchema'][]>(
      `/backend/api/issues/${issueId}/comments${page ? `?page=${page}&page_size=${pageSize}` : ''}` as `/backend/api/issues/{issue_id}/comments`,
      'GET',
      undefined,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось получить комментарии' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start POST')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const issueId = parseInt((await params).id)
    const body = await request.json()
    logger(routeName, 'Start POST', { issueId, body })

    const response = await backendApi<components['schemas']['IssueCommentSchema']>(
      `/backend/api/issues/${issueId}/comments` as `/backend/api/issues/{issue_id}/comments`,
      'POST',
      body,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось создать комментарий' },
      { status: 500 }
    )
  }
}
