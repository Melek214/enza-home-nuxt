<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '../../stores/useProductStore'

definePageMeta({ ssr: false })

const productStore = useProductStore()

onMounted(async () => {
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <div style="padding: 24px">
    <h1>Ürünler</h1>

    <div v-if="productStore.loading">
      Yükleniyor...
    </div>

    <ul v-else>
      <li v-for="p in productStore.products" :key="p.id">
        <NuxtLink :to="`/products/${p.id}`">
          {{ p.name }} - {{ p.price }} ₺
        </NuxtLink>
      </li>
    </ul>

    <div v-if="!productStore.loading && productStore.products.length === 0">
      Hiç ürün bulunamadı.
    </div>
  </div>
</template>
