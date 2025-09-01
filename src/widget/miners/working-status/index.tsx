'use client'
import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import { useMinersStore } from '@/entities/miners/minersStore'
import {
  ComposedChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'
dayjs.locale('ru')

interface ChartDataPoint {
  timestamp: string
  [key: string]: string | number
}

export function WorkingStatusChart() {
  const { miners, workingStatus } = useMinersStore()

  const chartData = useMemo(() => {
    return workingStatus
      .map((point) => {
        const result: ChartDataPoint = {
          timestamp: point.timestamp,
        }

        miners.forEach((miner) => {
          result[miner.name] = 1
        })

        return result
      })
      .sort((a, b) => dayjs(a.timestamp).valueOf() - dayjs(b.timestamp).valueOf())
  }, [workingStatus, miners])

  // console.log({ chartData })
  // console.log({ workingStatus })

  const formatTimestamp = (timestamp: string) => {
    return dayjs(timestamp).format('DD MMM HH:00')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Работа Аппаратов</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: '#10B981' }} />
              <span className="text-sm">Работает</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: '#EF4444' }} />
              <span className="text-sm">Не работает</span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData} barGap={0} barCategoryGap={0}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis
                  dataKey="timestamp"
                  tickFormatter={formatTimestamp}
                  interval="preserveStartEnd"
                  minTickGap={50}
                />

                <YAxis domain={[0, miners.length]} hide />

                <Tooltip
                  labelFormatter={(label) => formatTimestamp(String(label))}
                  formatter={(_, name, props) => {
                    const timestamp = props?.payload?.timestamp

                    const isWorking = workingStatus.find(
                      status => status.timestamp === timestamp
                    )?.minersStatus[miners.find(m => m.name === name)?.id || '']

                    return [isWorking ? 'Работает' : 'Не работает', name]
                  }}
                />

                {miners.map((miner) => (
                  <Bar
                    key={miner.id}
                    dataKey={miner.name}
                    stackId="miners"
                    barSize={40}
                    isAnimationActive={false}
                  >
                    {chartData.map((entry) => {
                      const isWorking = workingStatus.find(
                        status => status.timestamp === entry.timestamp
                      )?.minersStatus[miner.id]

                      return (
                        <Cell
                          key={`cell-${entry.timestamp}`}
                          fill={isWorking ? '#10B981' : '#EF4444'}
                        />
                      )
                    })}
                  </Bar>
                ))}
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
