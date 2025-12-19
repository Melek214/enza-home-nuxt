import { defineStore } from 'pinia'
import type { Product } from '~/types/Product'

interface CartItem {
  product: Product
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    totalQuantity: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),

    totalPrice: (state) =>
      state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
  },

  actions: {
    addToCart(product: Product) {
      const existing = this.items.find(
        (item) => item.product.id === product.id
      )

      if (existing) {
        existing.quantity++
      } else {
        this.items.push({ product, quantity: 1 })
      }
    },

    increase(productId: string) {
      const item = this.items.find((i) => i.product.id === productId)
      if (item) item.quantity++
    },

    decrease(productId: string) {
      const item = this.items.find((i) => i.product.id === productId)
      if (!item) return

      if (item.quantity > 1) {
        item.quantity--
      } else {
        this.removeFromCart(productId)
      }
    },

    removeFromCart(productId: string) {
      this.items = this.items.filter(
        (item) => item.product.id !== productId
      )
    },

    clearCart() {
      this.items = []
    },
  },
})
