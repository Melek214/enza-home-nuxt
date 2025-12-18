import { defineStore } from 'pinia'
import { collection, addDoc, type Firestore } from 'firebase/firestore'
import type { Order } from '../../types/Order'

export const useOrderStore = defineStore('order', {
  actions: {
    async createOrder(db: Firestore, order: Omit<Order, 'id'>) {
      await addDoc(collection(db, 'orders'), order)
    }
  }
})
