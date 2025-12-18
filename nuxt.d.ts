import type { Firestore } from 'firebase/firestore'

declare module '#app' {
  interface NuxtApp {
    $db: Firestore
  }
}

declare module 'vue' {
  interface ComponentCustomProperties {
    $db: Firestore
  }
}

export {}
