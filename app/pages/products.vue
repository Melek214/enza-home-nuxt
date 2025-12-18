<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '../stores/useProductStore'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
    
})
</script>

<template>
  <div style="padding: 24px">
    <h1>Ürünler</h1>

    <div v-if="productStore.loading">
      Yükleniyor...
    </div>

    <ul v-else>
      <li
        v-for="product in productStore.products"
        :key="product.id"
      >
        {{ product.name }} - {{ product.price }} ₺
      </li>
    </ul>

    <div v-if="!productStore.loading && productStore.products.length === 0">
      Hiç ürün bulunamadı.
    </div>
  </div>
</template>
