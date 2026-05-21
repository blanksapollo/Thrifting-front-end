import { defineStore } from 'pinia'

type CartItem = { id: string; name: string; price: number; qty: number }

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    totalItems: (state) => state.items.reduce((s, i) => s + i.qty, 0),
    totalPrice: (state) => state.items.reduce((s, i) => s + i.qty * i.price, 0),
  },
  actions: {
    addToCart(product: { id?: string; name: string; price: string | number }) {
      const id = product.id ?? String(product.name)
      const price =
        typeof product.price === 'string'
          ? Number(String(product.price).replace(/[^0-9.]/g, ''))
          : product.price
      const existing = this.items.find((i) => i.id === id)
      if (existing) {
        existing.qty += 1
      } else {
        this.items.push({ id, name: product.name, price: price || 0, qty: 1 })
      }
    },
    removeFromCart(id: string) {
      this.items = this.items.filter((i) => i.id !== id)
    },
    clearCart() {
      this.items = []
    },
  },
  persist: true,
})
