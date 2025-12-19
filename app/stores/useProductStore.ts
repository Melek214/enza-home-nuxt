import { defineStore } from 'pinia'
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from 'firebase/firestore'
import type { Product } from '~/types/Product'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[],
    loading: false,
  }),

  actions: {
    // 🔹 TÜM ÜRÜNLERİ ÇEK
    async fetchProducts() {
      this.loading = true
      try {
        const { $db } = useNuxtApp()
        if (!$db) throw new Error('Firestore bağlantısı yok')

        const snap = await getDocs(collection($db, 'products'))
        this.products = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Product, 'id'>),
        }))
      } catch (error) {
        console.error('Ürünler çekilemedi:', error)
      } finally {
        this.loading = false
      }
    },

    // 🔹 ÜRÜN EKLE (WRITE)
    async addProduct(product: Omit<Product, 'id'>) {
      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      const docRef = await addDoc(collection($db, 'products'), product)

      // local state güncelle
      this.products.push({
        id: docRef.id,
        ...product,
      })
    },

    // 🔹 ÜRÜN GÜNCELLE (UPDATE)
    async updateProduct(product: Product) {
      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      const { id, ...data } = product
      await updateDoc(doc($db, 'products', id), data)

      const index = this.products.findIndex((p) => p.id === id)
      if (index !== -1) {
        this.products[index] = product
      }
    },

    // 🔹 ID’YE GÖRE ÜRÜN (LOCAL)
    getProductById(id: string) {
      return this.products.find((p) => p.id === id)
    },
  },
})
