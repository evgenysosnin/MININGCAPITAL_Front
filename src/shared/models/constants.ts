import { components } from './api/types'

// Role
export type Role = 'support' | 'user' | 'admin' | 'sales' | 'logistics'

export const roleKeys: Record<Role, string> = {
  support: 'support',
  user: 'user',
  admin: 'admin',
  sales: 'sales',
  logistics: 'logistics',
}

export const USER_ROLES: components['schemas']['RoleSchema'][] = [
  {
    id: 3,
    key: roleKeys.admin,
    title: 'admin',
    dateCreate: '2025-02-18T09:46:08.215575',
    dateUpdate: '2025-02-18T09:46:08.215575',
  },

  {
    id: 5,
    key: roleKeys.user,
    title: 'user',
    dateCreate: '2025-02-18T09:48:04.756567',
    dateUpdate: '2025-02-18T09:48:04.756567',
  },

  {
    id: 11,
    key: roleKeys.support,
    title: 'Support manager',
    dateCreate: '2025-02-19T09:25:03.848363',
    dateUpdate: '2025-02-19T09:25:03.848363',
  },

  {
    id: 12,
    key: 'sales',
    title: 'Менеджер по продажам',
    dateCreate: '2025-02-21T07:28:03.239713',
    dateUpdate: '2025-02-21T07:28:03.239713',
  },

  {
    id: 13,
    key: 'logistics',
    title: 'Менеджер по логистике',
    dateCreate: '2025-02-21T07:28:24.132981',
    dateUpdate: '2025-02-21T07:28:24.132981',
  },
]

// Issues
export const ISSUE_CATEGORIES: components['schemas']['IssueCategorySchema'][] = [
  {
    id: 2,
    title: 'marketplace',
    dateCreate: '2025-02-20T06:46:43.578497',
    dateUpdate: '2025-02-20T06:46:43.578497',
  },

  {
    id: 3,
    title: 'logistics',
    dateCreate: '2025-02-20T13:37:36.113115',
    dateUpdate: '2025-02-20T13:37:36.113115',
  },
  {
    id: 4,
    title: 'common',
    dateCreate: '2025-02-21T07:39:50.613951',
    dateUpdate: '2025-02-21T07:39:50.613951',
  },
  {
    id: 5,
    title: 'technical',
    dateCreate: '2025-03-13T07:10:31.705625',
    dateUpdate: '2025-03-13T07:10:31.705625',
  },
  {
    id: 6,
    title: 'financial',
    dateCreate: '2025-03-13T07:11:16.043643',
    dateUpdate: '2025-03-13T07:11:16.043643',
  },
]

export const ISSUE_STATUSES: components['schemas']['IssueStatusEnum'][] = [
  'OPENED',
  'IN_WORK',
  'CLOSED',
  'DELETED',
]

// Commodity
export const HASH_RATE_NAMES: components['schemas']['HashrateNameSchema'][] = [
  {
    id: 2,
    name: 'TH/s',
    title: 'Терахэш',
    description: '1 триллион',
    dateCreate: '2025-03-13T02:19:59',
    dateUpdate: '2025-03-12T23:20:03.754035',
  },
  {
    id: 5,
    name: 'ZH/s',
    title: 'Зэттахэш',
    description: '1 секстиллион',
    dateCreate: '2025-03-12T23:22:15.728443',
    dateUpdate: '2025-03-12T23:22:15.728443',
  },
  {
    id: 4,
    name: 'EH/s',
    title: 'Эксахэш',
    description: '1 квинтиллион',
    dateCreate: '2025-03-12T23:21:31.044364',
    dateUpdate: '2025-03-12T23:21:31.044364',
  },
  {
    id: 3,
    name: 'PH/s',
    title: 'Петахэш',
    description: '1 квадриллион',
    dateCreate: '2025-03-12T23:20:47.151932',
    dateUpdate: '2025-03-12T23:20:47.151932',
  },
  {
    id: 1,
    name: 'GH/s',
    title: 'Гигахэш',
    description: '1 миллиард',
    dateCreate: '2025-03-12T23:19:07.982000',
    dateUpdate: '2025-03-12T23:19:07.982032',
  },
]

export const MINING_ALGORITHMS: components['schemas']['HashingAlgorithmSchema'][] = [
  {
    id: 6,
    name: 'Equihash',
    dateCreate: '2025-03-12T23:24:55.511735',
    dateUpdate: '2025-03-12T23:24:55.511735',
  },
  {
    id: 5,
    name: 'Ethash',
    dateCreate: '2025-03-12T23:24:45.361787',
    dateUpdate: '2025-03-12T23:24:45.361787',
  },
  {
    id: 4,
    name: 'Cryptonight',
    dateCreate: '2025-03-12T23:24:35.020293',
    dateUpdate: '2025-03-12T23:24:35.020293',
  },
  {
    id: 3,
    name: 'X11',
    dateCreate: '2025-03-12T23:24:24.317646',
    dateUpdate: '2025-03-12T23:24:24.317646',
  },
  {
    id: 2,
    name: 'Scrypt',
    dateCreate: '2025-03-12T23:24:13.367106',
    dateUpdate: '2025-03-12T23:24:13.367106',
  },
  {
    id: 1,
    name: 'SHA-256',
    dateCreate: '2025-03-12T23:24:00.490013',
    dateUpdate: '2025-03-12T23:24:00.490013',
  },
]

export const MINING_CATEGORIES: components['schemas']['CommodityCategorySchema'][] = [
  {
    id: 4,
    title: 'FPGA',
    dateCreate: '2025-03-21T04:33:22.684556',
    dateUpdate: '2025-03-21T04:33:22.684556',
  },
  {
    id: 3,
    title: 'GPU',
    dateCreate: '2025-03-21T04:33:06.435482',
    dateUpdate: '2025-03-21T04:33:06.435482',
  },
  {
    id: 0,
    title: 'ASIC',
    dateCreate: '2025-03-12T23:18:17.359750',
    dateUpdate: '2025-03-12T23:18:17.359750',
  },
]

export const MINING_STATUS: components['schemas']['CommodityStatusEnum'][] = [
  'PUBLISHED',
  'DELETED',
]


export const PAGE_ITEM_SIZE = 10
