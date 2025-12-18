<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../../stores/useProductStore'

const route = useRoute()
const productStore = useProductStore()

// URL'den gelen değer
const categoryId = computed(() => route.params.slug as string)

// Sayfa açıldığında ürünleri çek
onMounted(() => {
  if (productStore.products.length === 0) {
    productStore.fetchProducts()
  }
})

// Filtrelenmiş ürünler
const filteredProducts = computed(() => {
  if (!categoryId.value) return []

  return productStore.products.filter(
    p =>
      p.categorySlug === categoryId.value &&
      p.active !== false
  )
})
</script>

<template>
  <div style="padding: 24px">
    <h1>Kategori Ürünleri</h1>

    <p style="opacity: 0.7">
      Kategori ID: {{ categoryId }}
    </p>

    <div v-if="productStore.loading">
      Yükleniyor...
    </div>

    <ul v-else-if="filteredProducts.length">
      <li v-for="p in filteredProducts" :key="p.id">
        {{ p.name }} - {{ p.price }} ₺
      </li>
    </ul>

    <div v-else>
      Bu kategoriye ait ürün bulunamadı.
    </div>
  </div>
</template>
