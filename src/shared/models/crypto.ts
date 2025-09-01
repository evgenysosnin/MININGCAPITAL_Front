export const MINING_ALGORITHMS = [
  'SHA-256',
  'Ethash',
  'Scrypt',
  'X11',
  'Equihash',
  'RandomX',
] as const

export const MINEABLE_COINS = [
  'Bitcoin',
  'Ethereum',
  'Litecoin',
  'Dash',
  'Zcash',
  'Monero',
] as const

export const MINING_POOLS = [
  '-',
  'F2Pool',
  'AntPool',
  'Binance Pool',
  'ViaBTC',
  'Foundry USA',
  'Poolin',
] as const

export type MiningAlgorithm = typeof MINING_ALGORITHMS[number]
export type MineableCoin = typeof MINEABLE_COINS[number]
export type MiningPool = typeof MINING_POOLS[number]
