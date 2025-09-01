import { priceFormat } from '@/shared/lib/priceFormat'
import { cn } from '@/shared/lib/utils'
import { useStatisticsStore } from '@/shared/store/statisticsStore'
import { Card } from '@/shared/ui/components/card'
import { H3 } from '@/shared/ui/components/typography'

type CurrencyDistributionProps = {
  className?: string
}

export const CurrencyDistribution = ({ className }: CurrencyDistributionProps) => {
  const { statistics } = useStatisticsStore()

  return (
    <Card className={cn('p-4', className)}>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <H3>Распределение по валютам</H3>
          <span className="text-sm text-gray-500">по данным на сегодня, {new Date().toLocaleTimeString()}</span>
        </div>
        <div className="flex flex-col gap-2">
          {statistics.currencyDistribution.map((currency) => (
            <div key={currency.currency} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="font-medium">{currency.currency}:</span>
              <span className="font-bold">{priceFormat(currency.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
