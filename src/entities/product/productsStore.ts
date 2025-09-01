import { Product } from '@/entities/product'
import { create } from 'zustand'

type ProductStore = {
  products: Product[]
  clear: () => void
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (product: Product) => void
  setProducts: (products: Product[]) => void
  isLoading: boolean
  setIsLoading: (isLoading: boolean) => void
  fetchProducts: () => Promise<void>
  deleteCommodity: (id: number) => Promise<void>
}

export const useProductsStore = create<ProductStore>((set) => ({
  addProduct: (product) =>
    set((state) => ({
      products: [...state.products, { ...product, id: Date.now() }],
    })),

  clear: () => set({ products: [] }),
  products: [],
  setProducts: (products) => set({ products }),
  isLoading: true,
  setIsLoading: (isLoading) => set({ isLoading }),

  updateProduct: (updatedProduct) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    })),

  fetchProducts: async () => {
    try {
      const response = await fetch('/api/marketplace/commodities')

      if (!response.ok) {
        throw new Error('Не удалось загрузить товары')
      }

      const data = await response.json()
      set({ products: data })
    } finally {
      set({ isLoading: false })
    }
  },

  deleteCommodity: async (id: number) => {
    try {
      const response = await fetch(`/api/marketplace/commodities/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Ошибка при удалении товара')
      }

      set((state) => ({
        products: state.products.filter((product) => product.id !== id),
      }))
    } catch (error) {
      console.error(error)
    }
  },
}))
