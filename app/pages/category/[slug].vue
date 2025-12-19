<script setup lang="ts">
definePageMeta({
  ssr: false
})
import { computed, onMounted } from 'vue'
import { useRoute } from '#imports'
import { useProductStore } from '../../stores/useProductStore'

const route = useRoute()
const productStore = useProductStore()

// URL'den gelen parametre: /category/<BURASI>
const categoryId = computed(() => String(route.params.slug || ''))

const filteredProducts = computed(() => {
  return productStore.products.filter((p) => {
    // active yoksa da göster (active === false ise gizle)
    const isActive = p.active !== false
    return p.categoryId === categoryId.value && isActive
  })
})

onMounted(async () => {
  try {
    // Ürünler boşsa fetch et
    if (productStore.products.length === 0) {
      await productStore.fetchProducts()
    }
  } catch (e) {
    console.error('Kategori sayfası ürün çekme hatası:', e)
  }
})
</script>

<template>
  <div style="padding: 24px">
    <h1>Kategori</h1>
    <p><b>categoryId:</b> {{ categoryId }}</p>

    <div v-if="productStore.loading">Yükleniyor...</div>

    <ul v-else>
      <li v-for="p in filteredProducts" :key="p.id">
        <NuxtLink 
          :to="{ name: 'products-id', params: { id: p.id } }"
          style="display: inline-block; pointer-events: auto; color: #fff;"
        >
          {{ p.name }} - {{ p.price }} ₺
        </NuxtLink>
      </li>
    </ul>

    <div v-if="!productStore.loading && filteredProducts.length === 0">
      Bu kategoriye ait ürün yok.
    </div>
  </div>
</template>
