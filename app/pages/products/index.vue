<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '@/stores/useProductStore'
import ProductCard from '@/components/ProductCard.vue'

definePageMeta({ ssr: false })

const productStore = useProductStore()

onMounted(async () => {
  if (productStore.products.length === 0) {
    await productStore.fetchProducts()
  }
})
</script>

<template>
  <ProductCard
  image="https://picsum.photos/300/200"
  title="TEST ÜRÜN"
  desc="Bu bir test açıklaması"
  detail="Detay metni"
  price="9999"
  oldPrice="12999"
/>

  <div style="padding: 24px">
    <h1>Ürünler</h1>

    <div v-if="productStore.loading">
      Yükleniyor...
    </div>

    <div v-else-if="productStore.products.length" class="grid">
      <NuxtLink
        v-for="p in productStore.products"
        :key="p.id"
        :to="`/products/${p.id}`"
        class="card-link"
      >
        <ProductCard
          :image="p.image"
          :title="p.name"
          :desc="p.description"
          detail=""
          :price="String(p.price)"
          oldPrice=""
        />
      </NuxtLink>
    </div>

    <div v-else>
      Hiç ürün bulunamadı.
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.card-link {
  text-decoration: none;
  color: inherit;
}
</style>
