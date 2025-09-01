import { components } from '@/shared/models/api/types'
import { MINING_POOLS } from '@/shared/models/crypto'
import { z } from 'zod'

export type Product = components['schemas']['CommoditySchema']

export const productFormSchema: z.ZodType<
  Omit<
    Product,
    'id' | 'category' | 'hashingAlgorithm' | 'hashrateName' | 'dateCreate' | 'dateUpdate' | 'user'
  >
> = z.object({
  title: z.string().min(1, 'Обязательное поле'),
  description: z.string(),
  status: z.enum(['PUBLISHED', 'DELETED']), // components["schemas"]["CommodityStatusEnum"]
  categoryId: z.number(),
  hashingAlgorithmsId: z.number(),
  hashrate: z.number(),
  hashrateNameId: z.number(),
  electricity: z.number(),
  price: z.number(),
  poolUid: z.string(),

  images: z.array(
    z.object({
      id: z.number(),
      title: z.string().nullable(),
      fileName: z.string().nullable(),
      path: z.string(),
      size: z.number(),
      hasMain: z.boolean(),
      dateCreate: z.string(),
      dateUpdate: z.string(),
    }),
  ),
})

export type ProductFormValues = z.infer<typeof productFormSchema>

export const MinerWorkingStatus = ['online', 'offline', 'warning'] as const

export type Miner = Product & {
  temperature: number
  name: string
  efficiency: number
  workingStatus: (typeof MinerWorkingStatus)[number]
  lastConnect: string
  pool: (typeof MINING_POOLS)[number]
  datacenter: string
}
