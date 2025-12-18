import { defineStore } from 'pinia'
import { collection, getDocs } from 'firebase/firestore'
import type { Category } from '~/types/Category'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categories: [] as Category[],
    loading: false
  }),

  actions: {
    async fetchCategories() {
      this.loading = true

      try {
        const { $db } = useNuxtApp()

        if (!$db) {
          console.error('Firestore db bulunamadı')
          return
        }

        const snap = await getDocs(collection($db, 'categories'))

        this.categories = snap.docs.map(d => ({
          id: d.id,
          ...(d.data() as Omit<Category, 'id'>)
        }))
      } catch (err) {
        console.error('Kategori çekme hatası:', err)
      } finally {
        this.loading = false
      }
    }
  }
})
