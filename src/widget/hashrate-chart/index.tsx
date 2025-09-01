import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/components/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useState } from 'react'
import { useMinersStore } from '@/entities/miners/minersStore'
import { MINING_POOLS, MiningPool } from '@/shared/models/crypto'
import { Loader } from '@/shared/ui/components/loader'

type TimeFilter = 'day' | 'week' | 'month' | 'year' | 'all'
type ViewMode = 'total' | 'miners' | 'pools'

const viewModes: Array<ViewMode> = ['total', 'miners', 'pools']

interface HashRateChartProps {
  className?: string
}

const MINER_COLORS = {
  '1': '#ff6b00',
  '2': '#402910',
  '3': '#000000',
  '4': '#6e0d0d',
}

const POOL_COLORS: Record<MiningPool[number], string> = {
  F2Pool: '#1a9edb',
  AntPool: '#00b4c9',
  'Binance Pool': '#f0b90b',
  '-': '#666666',
}

export function HashRateChart({ className }: HashRateChartProps) {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('day')
  const [viewMode, setViewMode] = useState<ViewMode>('total')
  const hashRateHistory = useMinersStore((state) => state.hashRateHistory)
  const miners = useMinersStore((state) => state.miners)

  if (!hashRateHistory.length) {
    return <Loader />
  }

  const chartData = (() => {
    const getPoolHashRates = (minersHashRate: Record<string, number>) => {
      const poolHashRates: Record<string, number> = {}

      miners.forEach((miner) => {
        const minerHashRate = minersHashRate[miner.id] || 0
        poolHashRates[miner.pool] = (poolHashRates[miner.pool] || 0) + minerHashRate
      })

      return poolHashRates
    }

    switch (timeFilter) {
      case 'day':
        const lastPoint = hashRateHistory[hashRateHistory.length - 1]
        return Array.from({ length: 24 }, (_, i) => ({
          time: `${i}:00`,
          total: lastPoint.totalHashRate,
          ...lastPoint.minersHashRate,
          ...getPoolHashRates(lastPoint.minersHashRate),
        }))
      case 'week':
        return hashRateHistory.slice(-7).map((point) => ({
          timestamp: point.timestamp,
          total: point.totalHashRate,
          ...point.minersHashRate,
          ...getPoolHashRates(point.minersHashRate),
        }))
      case 'month':
        return hashRateHistory.slice(-30).map((point) => ({
          timestamp: point.timestamp,
          total: point.totalHashRate,
          ...point.minersHashRate,
          ...getPoolHashRates(point.minersHashRate),
        }))
      case 'year':
        return hashRateHistory.slice(-365).map((point) => ({
          timestamp: point.timestamp,
          total: point.totalHashRate,
          ...point.minersHashRate,
          ...getPoolHashRates(point.minersHashRate),
        }))
      case 'all':
        return hashRateHistory.map((point) => ({
          timestamp: point.timestamp,
          total: point.totalHashRate,
          ...point.minersHashRate,
          ...getPoolHashRates(point.minersHashRate),
        }))
    }
  })()

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>График хешрейта</CardTitle>

        <div className="flex gap-4">
          <div className="flex gap-2">
            {(['day', 'week', 'month', 'year', 'all'] as TimeFilter[]).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-3 py-1 rounded ${
                  timeFilter === filter ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                }`}
              >
                {filter === 'day' && 'День'}
                {filter === 'week' && 'Неделя'}
                {filter === 'month' && 'Месяц'}
                {filter === 'year' && 'Год'}
                {filter === 'all' && 'Все время'}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            {viewModes.map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`px-3 py-1 rounded ${
                  viewMode === mode ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                }`}
              >
                {mode === 'total' && 'Общий'}
                {mode === 'miners' && 'По майнерам'}
                {mode === 'pools' && 'По пулам'}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey={timeFilter === 'day' ? 'time' : 'timestamp'}
                label={{
                  value:
                    timeFilter === 'day'
                      ? 'Часы'
                      : timeFilter === 'week'
                        ? 'Дни'
                        : timeFilter === 'month'
                          ? 'Дни'
                          : 'Месяцы',
                  position: 'insideBottom',
                  offset: -5,
                }}
                tickFormatter={(value) => {
                  if (timeFilter === 'day') {
                    return value
                  }

                  return new Date(value).toLocaleDateString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                  })
                }}
              />

              <YAxis
                label={{
                  value: 'Хешрейт',
                  angle: -90,
                  position: 'insideLeft',
                }}
                domain={['auto', 'auto']}
              />

              <Tooltip
                formatter={(value: number) => value.toLocaleString()}
                labelFormatter={(label) => `Время: ${label}`}
              />

              <Legend />

              {viewMode === 'total' && (
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Общий хешрейт"
                  stroke="#ff6b00"
                  strokeWidth={2}
                  dot={{ r: 1 }}
                />
              )}

              {viewMode === 'miners' &&
                miners.map((miner) => (
                  <Line
                    key={miner.id}
                    type="monotone"
                    dataKey={miner.id}
                    name={miner.name}
                    stroke={MINER_COLORS[String(miner.id) as keyof typeof MINER_COLORS]}
                    strokeWidth={2}
                    dot={{ r: 1 }}
                  />
                ))}

              {viewMode === 'pools' &&
                MINING_POOLS.map((pool) => (
                  <Line
                    key={pool}
                    type="monotone"
                    dataKey={pool}
                    name={pool}
                    stroke={POOL_COLORS[pool as keyof typeof POOL_COLORS]}
                    strokeWidth={2}
                    dot={{ r: 1 }}
                  />
                ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
