import { create } from 'zustand'

type BtcPriceStore = {
  price: number
  setPrice: (price: number) => void
}

export const useBtcPrice = create<BtcPriceStore>((set) => ({
  price: 0,
  setPrice: (price: number) => set(() => ({ price })),
}))
