import { defineStore } from 'pinia'
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore'
import type { Product } from '@/types/Product'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[],
    loading: false,
  }),

  actions: {
    // 🔹 TÜM ÜRÜNLER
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
      } finally {
        this.loading = false
      }
    },

    // 🔹 TEK ÜRÜN (ID İLE)
    async fetchProductById(id: string): Promise<Product> {
      const existing = this.products.find(p => p.id === id)
      if (existing) return existing

      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      const snap = await getDoc(doc($db, 'products', id))
      if (!snap.exists()) throw new Error('Ürün bulunamadı')

      const product: Product = {
        id: snap.id,
        ...(snap.data() as Omit<Product, 'id'>),
      }

      this.products.push(product)
      return product
    },

    // 🔹 EKLE
    async addProduct(product: Omit<Product, 'id'>) {
      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      const ref = await addDoc(collection($db, 'products'), product)
      this.products.push({ id: ref.id, ...product })
    },

    // 🔹 GÜNCELLE
    async updateProduct(product: Product) {
      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      const { id, ...data } = product
      await updateDoc(doc($db, 'products', id), data)

      const index = this.products.findIndex(p => p.id === id)
      if (index !== -1) this.products[index] = product
    },

    // 🔴 ÜRÜN SİL
    async deleteProduct(id: string) {
      const { $db } = useNuxtApp()
      if (!$db) throw new Error('Firestore bağlantısı yok')

      await deleteDoc(doc($db, 'products', id))

      // store’dan da sil
      this.products = this.products.filter(p => p.id !== id)
    },
  }
})
