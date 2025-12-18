import { defineNuxtPlugin } from '#app'
import { initializeApp , getApps} from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import type { Firestore } from 'firebase/firestore'

export default defineNuxtPlugin(() => {
  const firebaseConfig = {
    apiKey: "AIzaSyATIwnBaUYmjB7UmksIH6m54Fz9Q5v5c1E",
    authDomain: "enza-home-backend.firebaseapp.com",
    projectId: "enza-home-backend",
    storageBucket: "enza-home-backend.firebasestorage.app",
    messagingSenderId: "732912519192",
    appId: "1:732912519192:web:1e657f3595046c99485b6d"
  }

  // Aynı app'i iki kere initialize etmesin diye:
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
  const db = getFirestore(app as any)

  return {
    provide: { db }
  }
})
