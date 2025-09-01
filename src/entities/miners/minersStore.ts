import { Miner } from '@/entities/product'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type MiningSession = {
  timestamp: string
  coin: string
  hashRate: number
  amountMined: number
  isWorking: boolean
}

export type UserMiner = {
  id: number
  minerId: number
  userId: string
  purchaseDate: string
  configuredCoin: string
  miningHistory: MiningSession[]
  miner: Miner
}

export type HashRateDataPoint = {
  timestamp: string
  minersHashRate: Record<string, number>
  totalHashRate: number
}

export type WorkingStatusPoint = {
  timestamp: string
  minersStatus: Record<string, boolean>
}

type MinersState = {
  miners: Miner[]
  userMiners: UserMiner[]
  hashRateHistory: HashRateDataPoint[]
  workingStatus: WorkingStatusPoint[]
  isHydrated: boolean
  setMiners: (miners: Miner[]) => void
  setHashRateHistory: (history: HashRateDataPoint[]) => void
  setWorkingStatus: (status: WorkingStatusPoint[]) => void
  updateMiner: (updatedMiner: { id: number } & Partial<Miner>) => void
  deleteMiner: (minerId: number) => void
  deleteMiners: (minerIds: number[]) => void
  setHydrated: (hydrated: boolean) => void
  addMinerToUser: (miner: Miner, userId: string) => void
  updateUserMinerHistory: (userMinerId: number, session: MiningSession) => void
}

const initialMiners: Miner[] = [
  // {
  //   id: 1,
  //   name: 'Майнер Руководителя',
  //   title: 'Майнер Руководителя Заголовок',
  //   description: 'Майнер Руководителя Описание',
  //   hashrate: 1000000,
  //   efficiency: 0.6,

  //   hashingAlgorithmsId: 1,

  //   hashingAlgorithm: {
  //     id: 1,
  //     name: 'SHA-256',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   hashrateNameId: 1,

  //   hashrateName: {
  //     id: 1,
  //     name: 'GH/s',
  //     title: 'Гигахэш',
  //     description: '1 миллиард',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   electricity: 1000,
  //   status: 'PUBLISHED',

  //   categoryId: 0,

  //   category: {
  //     id: 0,
  //     title: 'ASIC',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   dateCreate: new Date().toISOString(),
  //   dateUpdate: new Date().toISOString(),
  //   temperature: 65,
  //   workingStatus: 'online',
  //   lastConnect: new Date().toISOString(),
  //   pool: 'F2Pool',
  //   datacenter: 'DC-1 Москва',
  //   images: [],
  //   price: 100000,
  //   poolUid: 'F2Pool',
  // },

  // {
  //   id: 2,
  //   name: 'Муровейчик',
  //   title: 'Муровейчик Майнер',
  //   description: 'Муровейчик очень мощный майнер',
  //   hashrate: 3000000,
  //   efficiency: 0.9,

  //   hashingAlgorithmsId: 2,

  //   hashingAlgorithm: {
  //     id: 2,
  //     name: 'Scrypt',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   hashrateNameId: 2,

  //   hashrateName: {
  //     id: 2,
  //     name: 'TH/s',
  //     title: 'Терахэш',
  //     description: '1 триллион',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   electricity: 4500,
  //   status: 'PUBLISHED',

  //   categoryId: 3,

  //   category: {
  //     id: 3,
  //     title: 'GPU',
  //     dateCreate: new Date().toISOString(),
  //     dateUpdate: new Date().toISOString(),
  //   },

  //   dateCreate: new Date().toISOString(),
  //   dateUpdate: new Date().toISOString(),
  //   temperature: 75,
  //   workingStatus: 'online',
  //   lastConnect: new Date().toISOString(),
  //   pool: '-',
  //   datacenter: 'DC-1 Санкт Петербург',
  //   images: [],
  //   price: 350000,
  //   poolUid: '-',
  // },
]

const generateHistoricalData = (miners: Miner[]): HashRateDataPoint[] => {
  const data: HashRateDataPoint[] = []
  const now = new Date()
  const twoYearsAgo = new Date(now).setMonth(now.getMonth() - 24)

  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000
    return x - Math.floor(x)
  }

  for (let d = new Date(twoYearsAgo); d <= now; d.setDate(d.getDate() + 1)) {
    const dayData: HashRateDataPoint = {
      timestamp: d.toISOString().split('T')[0],
      minersHashRate: {},
      totalHashRate: 0,
    }

    let totalDayHashRate = 0

    miners.forEach((miner) => {
      const seed = d.getTime() + miner.id

      // Базовая эффективность влияет на максимальный хешрейт
      const baseHashRate = miner.hashrate * miner.efficiency

      // Недельная вариация (синусоида) - имитация регулярных колебаний
      const weeklyVariation = Math.sin(d.getTime() / (1000 * 60 * 60 * 24 * 7)) * Math.random()

      // Случайные колебания зависят от эффективности
      // Чем выше эффективность, тем меньше случайных колебаний
      const randomVariation = (seededRandom(seed) - 0.5) * (1 - miner.efficiency) * Math.random()

      // Температурная вариация (сезонная)
      const seasonalVariation = Math.sin(d.getTime() / (1000 * 60 * 60 * 24 * 365)) * Math.random()

      // Итоговый хешрейт
      const minerDayHashRate = Math.round(
        baseHashRate * (1 + weeklyVariation + randomVariation + seasonalVariation),
      )

      dayData.minersHashRate[miner.id.toString()] = minerDayHashRate
      totalDayHashRate += minerDayHashRate
    })

    dayData.totalHashRate = totalDayHashRate
    data.push(dayData)
  }

  return data
}

const initialHashRateHistory = generateHistoricalData(initialMiners)

const generateWorkingStatus = (miners: Miner[]): WorkingStatusPoint[] => {
  const data: WorkingStatusPoint[] = []
  const now = new Date()
  const sevenDaysAgo = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000)

  for (let d = new Date(sevenDaysAgo); d <= now; d.setHours(d.getHours() + 1)) {
    const hourData: WorkingStatusPoint = {
      timestamp: d.toISOString(),
      minersStatus: {},
    }

    miners.forEach((miner) => {
      const hourOfDay = d.getHours()

      // Базовая вероятность отключения (20%)
      let offlineProbability = 0.2

      // Увеличиваем вероятность отключения ночью (2-5 утра)
      if (hourOfDay >= 2 && hourOfDay <= 5) {
        offlineProbability += 0.4
      }

      // Случайные технические сбои (10% шанс)
      const hasRandomIssue = Math.random() < 0.1
      if (hasRandomIssue) {
        offlineProbability += 0.3
      }

      // Учитываем эффективность майнера (менее эффективные майнеры чаще выходят из строя)
      offlineProbability += (1 - miner.efficiency) * 0.3

      // Генерируем финальный статус
      const isWorking = Math.random() > offlineProbability
      hourData.minersStatus[miner.id.toString()] = isWorking
    })

    data.push(hourData)
  }

  return data
}

const initialWorkingStatus = generateWorkingStatus(initialMiners)

const generateMiningHistory = (startDate: Date): MiningSession[] => {
  const history: MiningSession[] = []
  const now = new Date()

  for (let d = new Date(startDate); d <= now; d.setHours(d.getHours() + 1)) {
    const isWorking = Math.random() > 0.1
    history.push({
      timestamp: d.toISOString(),
      coin: 'BTC', // Пример монеты, может меняться
      hashRate: isWorking ? Math.random() * 1000000 : 0,
      amountMined: isWorking ? Math.random() * 0.001 : 0,
      isWorking
    })
  }

  return history
}

export const useMinersStore = create<MinersState>()(
  persist(
    (set) => ({
      miners: initialMiners,
      userMiners: [],
      hashRateHistory: initialHashRateHistory,
      workingStatus: initialWorkingStatus,
      isHydrated: false,
      setMiners: (miners) => set({ miners }),
      setHashRateHistory: (history) => set({ hashRateHistory: history }),
      setWorkingStatus: (status) => set({ workingStatus: status }),
      setHydrated: (hydrated) => set({ isHydrated: hydrated }),
      updateMiner: (updatedMiner) =>
        set((state) => ({
          miners: state.miners.map((miner) =>
            miner.id === updatedMiner.id ? { ...miner, ...updatedMiner } : miner,
          ),
        })),
      deleteMiner: (minerId) =>
        set((state) => ({
          miners: state.miners.filter((miner) => miner.id !== minerId),
        })),
      deleteMiners: (minerIds) =>
        set((state) => ({
          miners: state.miners.filter((miner) => !minerIds.includes(miner.id)),
        })),
      addMinerToUser: (miner, userId) =>
        set((state) => {
          // Проверяем, есть ли уже такой майнер у пользователя
          const existingMiner = state.userMiners.find(
            (userMiner) =>
              userMiner.userId === userId &&
              userMiner.minerId === miner.id
          )

          if (existingMiner) {
            // Если майнер уже существует, возвращаем текущее состояние без изменений
            console.warn(`Майнер с ID ${miner.id} уже существует у пользователя ${userId}`)
            return state
          }

          const weekAgo = new Date()
          weekAgo.setDate(weekAgo.getDate() - 7)

          const newUserMiner: UserMiner = {
            id: Date.now(), // Уникальный ID для записи пользовательского майнера
            minerId: miner.id,
            userId,
            purchaseDate: new Date().toISOString(),
            configuredCoin: 'BTC',
            miningHistory: generateMiningHistory(weekAgo),
            miner,
          }

          return {
            userMiners: [...state.userMiners, newUserMiner]
          }
        }),
      updateUserMinerHistory: (userMinerId, session) =>
        set((state) => ({
          userMiners: state.userMiners.map(userMiner =>
            userMiner.id === userMinerId
              ? { ...userMiner, miningHistory: [...userMiner.miningHistory, session] }
              : userMiner
          )
        }))
    }),
    {
      name: 'miners-storage',
      onRehydrateStorage: () => (state) => {
        if (!state) {
          return {
            miners: initialMiners,
            userMiners: [],
            hashRateHistory: initialHashRateHistory,
            workingStatus: initialWorkingStatus,
            isHydrated: true,
          }
        }
        return { ...state, isHydrated: true }
      },
    },
  ),
)
