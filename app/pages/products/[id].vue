<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from '#imports'
import type { Product } from '@/types/Product'
import { useProductStore } from '@/stores/useProductStore'
import { useCartStore } from '@/stores/useCartStore'

definePageMeta({ ssr: false })

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()

const product = ref<Product | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  try {
    const id = String(route.params.id)

    // 🔴 EN KRİTİK KISIM
    if (productStore.products.length === 0) {
      await productStore.fetchProducts()
    }

    const found = productStore.products.find(p => p.id === id)

    if (!found) {
      throw new Error('Ürün bulunamadı')
    }

    product.value = found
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
