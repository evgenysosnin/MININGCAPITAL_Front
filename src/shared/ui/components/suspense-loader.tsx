import { Suspense } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './card'
import { Loader } from './loader'

export const SuspenseLoader = ({ children }: { children: React.ReactNode }) => {
  return (
    <Suspense
      fallback={
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Загрузка...</CardTitle>
          </CardHeader>

          <CardContent className="flex flex-col items-center gap-4">
            <Loader />
          </CardContent>
        </Card>
      }
    >
      {children}
    </Suspense>
  )
}
