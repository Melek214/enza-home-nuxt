<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from '#imports'
import { doc, getDoc } from 'firebase/firestore'
import type { Product } from '~/types/Product'
import { useCartStore } from '../../stores/useCartStore'


definePageMeta({ ssr: false})

const route = useRoute()
const product = ref<Product | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)
const cartStore = useCartStore()


onMounted(async () => {
  loading.value = true
  try {
    const { $db } = useNuxtApp()
    if (!$db) throw new Error('Firestore bağlantısı yok')

    const productId = String(route.params.id)
    console.log('Route ID:', productId)
    const snap = await getDoc(doc($db, 'products', productId))

    if (!snap.exists()) throw new Error('Ürün bulunamadı')

    product.value = {
      id: snap.id,
      ...(snap.data() as Omit<Product, 'id'>)
    }
  } catch (e: any) {
    error.value = e.message || 'Bir hata oluştu'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div style="padding: 24px">
    <div v-if="loading">Yükleniyor...</div>

    <div v-else-if="error">
      <p style="color: red">{{ error }}</p>
    </div>

    <div v-else-if="product">
      <h1>{{ product.name }}</h1>

      <img
        v-if="product.image"
        :src="product.image"
        alt="Ürün görseli"
        style="max-width: 400px; margin: 16px 0"
      />

      <p><b>Fiyat:</b> {{ product.price }} ₺</p>

      <p v-if="product.description">
        {{ product.description }}
      </p>

      <p v-if="product.stock !== undefined">
        <b>Stok:</b> {{ product.stock }}
      </p>

      <button 
        style="margin-top: 16px"
        :disabled="product.stock === 0"
        @click="product && cartStore.addToCart(product)"     
      >
        Sepete Ekle 
      </button>
    </div>
  </div>
</template>
