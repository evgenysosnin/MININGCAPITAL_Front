'use client'
import { Button } from '@/shared/ui/components/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { CheckCircle } from 'lucide-react'
import { FC } from 'react'

type Props = {
  actionCallback: VoidFunction
  actionText: string
}

export const EmailSentSuccess: FC<Props> = ({ actionCallback, actionText }) => {
  return (
    <Card className="flex flex-col items-center justify-center p-6" isAnimated>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-6 w-6 text-green-500" />
          Письмо отправлено на почтовый ящик
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p>Пожалуйста, проверьте свою почту для дальнейших инструкций.</p>
      </CardContent>

      <CardFooter>
        <Button onClick={actionCallback}>{actionText}</Button>
      </CardFooter>
    </Card>
  )
}
