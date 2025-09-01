import { useMinersStore } from '@/entities/miners/minersStore'
import { cn } from '@/shared/lib/utils'
import { Card } from '@/shared/ui/components/card'
import { H3 } from '@/shared/ui/components/typography'

type WorkingMinersProps = {
  className?: string
}

export const WorkingMiners = ({ className }: WorkingMinersProps) => {
  const { miners} = useMinersStore()

  return (
    <Card className={cn('p-4', className)}>
      <div className="flex flex-col gap-2">
        <H3>Работающих майнеров</H3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">{miners.length}</span>
          <span className="text-xl text-gray-500">/{miners.length}</span>
        </div>
        <p className="text-sm text-gray-500">по данным на сегодня, {new Date().toLocaleTimeString()}</p>
      </div>
    </Card>
  )
}
