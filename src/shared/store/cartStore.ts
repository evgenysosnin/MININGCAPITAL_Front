import { create } from 'zustand'
import { components } from '@/shared/models/api/types'

type CartItem = components['schemas']['CommoditiesInShoppingBasketSchema']

interface CartStore {
  items: CartItem[]
  isLoading: boolean
  error: string | null
  fetchCart: () => Promise<void>
  addToCart: (productId: number) => Promise<void>
  removeFromCart: (cartItemId: number) => Promise<void>
  clearCart: () => void
  getQuantity: (productId: number) => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isLoading: false,
  error: null,

  fetchCart: async () => {
    try {
      set({ isLoading: true, error: null })
      const response = await fetch('/api/marketplace/shopping-basket', {
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch cart')
      }

      const data = await response.json()
      console.log('Cart data from API:', data)
      set({ items: data })
      console.log('Cart state after update:', get().items)
    } catch (error) {
      console.error('Cart fetch error:', error)
      set({ error: error instanceof Error ? error.message : 'Не удалось загрузить корзину' })
    } finally {
      set({ isLoading: false })
    }
  },

  addToCart: async (productId) => {
    try {
      set({ isLoading: true, error: null })
      const body = {
        commodityId: productId,
        quantity: 1
      }

      console.log('Adding to cart:', body)
      const response = await fetch('/api/marketplace/shopping-basket', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to add to cart')
      }

      const data = await response.json()
      console.log('Add to cart response:', data)

      // Обновляем корзину после добавления
      await get().fetchCart()
    } catch (error) {
      console.error('Add to cart error:', error)
      set({ error: error instanceof Error ? error.message : 'Не удалось добавить товар в корзину' })
    } finally {
      set({ isLoading: false })
    }
  },

  removeFromCart: async (cartItemId) => {
    try {
      set({ isLoading: true, error: null })
      console.log('Removing from cart:', cartItemId)
      const response = await fetch(`/api/marketplace/shopping-basket/${cartItemId}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to remove from cart')
      }

      // Обновляем корзину после удаления
      await get().fetchCart()
    } catch (error) {
      console.error('Remove from cart error:', error)
      set({ error: error instanceof Error ? error.message : 'Не удалось удалить товар из корзины' })
    } finally {
      set({ isLoading: false })
    }
  },

  clearCart: () => set({ items: [] }),

  getQuantity: (productId) => {
    const state = get()
    const items = state.items.filter(item => item.commodity.id === productId)
    return items.length
  }
}))
