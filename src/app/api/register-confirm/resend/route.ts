import { backendApi } from '@/shared/api/backendApi'
import { isNodeEnvironment } from '@/shared/guards/node-environment'
import { components } from '@/shared/models/api/types'
import { NextResponse } from 'next/server'
import { logger } from '@/shared/lib/logger'

const routeName = 'Register Confirm Resend'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email } = body
    logger(routeName, 'Start', { email })
    if (!process.env.NODE_ENVIRONMENT) {
      throw new Error('NODE_ENVIRONMENT is not set')
    }

    if (!isNodeEnvironment(process.env.NODE_ENVIRONMENT)) {
      throw new Error('NODE_ENVIRONMENT incorrect')
    }

    const requestBody: components['schemas']['RegisterResendEmailSchema'] = {
      email,
      env: process.env.NODE_ENVIRONMENT,
    }

    const response = await backendApi<components['schemas']['ResponseStatusSchema']>(
      '/backend/api/access/register-resend-email',
      'POST',
      requestBody,
    )

    logger(routeName, 'Success')
    return NextResponse.json({ ok: response.ok })
  } catch (error) {
    logger(routeName, 'Error', { error })
    return NextResponse.json(
      { error: 'Не удалось отправить письмо подтверждения' },
      { status: 500 },
    )
  }
}
