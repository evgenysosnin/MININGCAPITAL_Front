import { priceFormat } from '@/shared/lib/priceFormat'
import { cn } from '@/shared/lib/utils'
import { useStatisticsStore } from '@/shared/store/statisticsStore'
import { Card } from '@/shared/ui/components/card'
import { H3 } from '@/shared/ui/components/typography'

type GeneratedCryptoProps = {
  className?: string
}

export const GeneratedCrypto = ({ className }: GeneratedCryptoProps) => {
  const { statistics } = useStatisticsStore()

  return (
    <Card className={cn('p-4', className)}>
      <div className="flex flex-col gap-2">
        <H3>Сгенерировано криптовалюты</H3>

        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{priceFormat(statistics.generatedThisMonth)}</span>
        </div>

        <p className="text-sm text-gray-500">за этот месяц</p>
      </div>
    </Card>
  )
}
