import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CurrencyDistribution = {
  currency: string
  amount: number
}

export type Statistics = {
  generatedThisMonth: number
  withdrawnThisMonth: number
  successIndex: number
  currencyDistribution: CurrencyDistribution[]
}

type StatisticsState = {
  statistics: Statistics
  setStatistics: (statistics: Partial<Statistics>) => void
}

const initialStatistics: Statistics = {
  generatedThisMonth: 58860,
  withdrawnThisMonth: 45000,
  successIndex: 7,
  currencyDistribution: [
    { currency: 'ETH', amount: 1775.79 },
    { currency: 'BTC', amount: 82415.25 },
    { currency: 'XMR', amount: 212.76 }
  ]
}

export const useStatisticsStore = create<StatisticsState>()(
  persist(
    (set) => ({
      statistics: initialStatistics,
      setStatistics: (newStats) =>
        set((state) => ({
          statistics: { ...state.statistics, ...newStats }
        }))
    }),
    {
      name: 'statistics-storage'
    }
  )
)
