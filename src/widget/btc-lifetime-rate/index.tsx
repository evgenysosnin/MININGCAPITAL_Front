'use client'
import { FC, useEffect, useState } from 'react'
import { Card, CardHeader, CardContent } from '@/shared/ui/components/card'
import { H4, Text } from '@/shared/ui/components/typography'
import { Loader } from '@/shared/ui/components/loader'
import { useBtcPrice } from '@/shared/store/btcPriceStore'
import { priceFormat } from '@/shared/lib/priceFormat'
import { cn } from '@/shared/lib/utils'
type Props = {
  className?: string
}

export const BTCLifetimeRate: FC<Props> = ({ className }) => {
  const { price, setPrice } = useBtcPrice()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const ws = new WebSocket('wss://ws.coincap.io/prices?assets=bitcoin')

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.bitcoin) {
        setPrice(parseFloat(data.bitcoin))
        setLoading(false)
      }
    }

    return () => ws.close()
  }, [setPrice])

  return (
    <Card className={cn(className)} isAnimated>
      <CardHeader>
        <H4 className="text-center">BTC/USD Live price</H4>
      </CardHeader>

      <CardContent>
        {loading ? (
          <Loader />
        ) : (
          <div className="text-center">
            <Text className="text-muted-foreground text-lg">Current price:</Text>

            <H4 className="m-0 text-green-700 font-bold">${priceFormat(price, 'USD')}</H4>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
