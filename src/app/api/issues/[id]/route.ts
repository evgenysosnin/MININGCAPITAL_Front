import { backendApi } from '@/shared/api/backendApi'
import { components } from '@/shared/models/api/types'
import { NextRequest, NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'
import { getServerToken } from '@/shared/lib/getServerToken'

const routeName = 'Issue [id]'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start GET')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const issueId = parseInt((await params).id)
    logger(routeName, 'Start GET', { issueId })

    const response = await backendApi<components['schemas']['IssueSchema']>(
      `/backend/api/issues/${issueId}` as `/backend/api/issues/{issue_id}`,
      'GET',
      undefined,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось получить обращение' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start PUT')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const issueId = parseInt((await params).id)
    const body = await request.json()
    logger(routeName, 'Start PUT', { issueId, body })

    const response = await backendApi<components['schemas']['IssueSchema']>(
      `/backend/api/issues/${issueId}` as `/backend/api/issues/{issue_id}`,
      'PUT',
      body,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось обновить обращение' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const accessToken = await getServerToken()
    logger(routeName, 'Start DELETE')

    if (!accessToken) {
      return NextResponse.json({ error: 'Не авторизован' }, { status: 401 })
    }

    const issueId = parseInt((await params).id)
    logger(routeName, 'Start DELETE', { issueId })

    const response = await backendApi<components['schemas']['IssueSchema']>(
      `/backend/api/issues/${issueId}` as `/backend/api/issues/{issue_id}`,
      'DELETE',
      undefined,
      {Authorization: `Bearer ${accessToken}`}
    )

    logger(routeName, 'Success')
    return NextResponse.json(response)
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось удалить обращение' },
      { status: 500 }
    )
  }
}
