<template>
  <div class="product-card">
    <img v-if="image" :src="image" alt="product" class="product-img" />

    <h3 v-if="title" class="product-title">{{ title }}</h3>
    <p v-if="desc" class="product-desc">{{ desc }}</p>
    <p v-if="detail" class="product-detail">{{ detail }}</p>

    <!-- Fiyat -->
    <ProductPrice :price="price" :oldPrice="oldPrice" />
  </div>
</template>

<script setup lang="ts">
// Nuxt'ta app/components auto-import var ama burada özellikle import edelim (hata olmasın diye)
import ProductPrice from '@/components/ProductPrice.vue'

defineProps<{
  image?: string
  title?: string
  desc?: string
  detail?: string
  price: string | number
  oldPrice?: string | number
}>()
</script>

<style scoped>
.product-card {
  width: 300px;
  cursor: pointer;
  transition: transform 0.2s;
}
.product-card:hover {
  transform: translateY(-6px);
}
.product-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.product-title {
  font-size: 16px;
  font-weight: bold;
}
.product-desc {
  font-size: 12px;
  color: #333;
}
.product-detail {
  font-size: 11px;
  color: #888;
}
</style>
