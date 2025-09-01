import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Issue Comment [commentId]'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; commentId: string }> },
) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start GET')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const { id, commentId } = await params
    logger(routeName, 'Start GET', { id, commentId })

    const response = await backendApi<components['schemas']['IssueSchema']>(
      `/backend/api/issues/${id}/comments/${commentId}` as `/backend/api/issues/{issue_id}/comments/{issue_comment_id}`,
      'GET',
      undefined,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось получить комментарий' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string; commentId: string }> },
) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start PUT')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const { id, commentId } = await params
    const body = await request.json()
    logger(routeName, 'Start PUT', { id, commentId, body })

    const response = await backendApi<components['schemas']['IssueCommentSchema']>(
      `/backend/api/issues/${id}/comments/${commentId}` as `/backend/api/issues/{issue_id}/comments/{issue_comment_id}`,
      'PUT',
      body,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось обновить комментарий' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string; commentId: string }> },
) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start DELETE')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const { id, commentId } = await params
    logger(routeName, 'Start DELETE', { id, commentId })

    const response = await backendApi<components['schemas']['IssueCommentSchema']>(
      `/backend/api/issues/${id}/comments/${commentId}` as `/backend/api/issues/{issue_id}/comments/{issue_comment_id}`,
      'DELETE',
      undefined,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json({ error: 'Не удалось удалить комментарий' }, { status: 500 })
  }
}
