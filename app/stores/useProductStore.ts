import { defineStore } from 'pinia'
import { collection, getDocs, addDoc, type Firestore } from 'firebase/firestore'
import type { Product } from '~/types/Product'
import { doc, getDoc } from 'firebase/firestore'


export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[],
    loading: false,
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      console.log("Veri çekme işlemi başladı...") // Konsoldan takip etmek için

      

      try {
        const { $db } = useNuxtApp()
        if (!$db) {
          console.error('Firestore db yok')
          return
        }
        // $db as any diyerek TypeScript hatasını engelliyoruz
        const snap = await getDocs(collection($db, 'products'))

        this.products = snap.docs.map(d => ({
          id: d.id,
          ...(d.data() as Omit<Product, 'id'>),
        }))
      } catch (err) {
        console.error('Ürün çekme hatası:', err)
      } finally {
        this.loading = false
      }
    },

    async addProduct(product: Omit<Product, 'id'>) {
      const { $db } = useNuxtApp()
      if (!$db) return

      await addDoc(collection($db, 'products'), product)
    },
      getProductById(id: string) {
      return this.products.find(p => p.id === id)
      }
  },
})
