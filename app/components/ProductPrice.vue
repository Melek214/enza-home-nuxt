<template>
  <div class="product-price">
    <span class="price">{{ price }} ₺</span>
    <span v-if="oldPrice" class="old-price">{{ oldPrice }} ₺</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  price: string | number
  oldPrice?: string | number
}>()
</script>

<style scoped>
.product-price {
  display: flex;
  gap: 8px;
  align-items: center;
}

.price {
  font-weight: bold;
  font-size: 16px;
}

.old-price {
  text-decoration: line-through;
  color: #888;
  font-size: 14px;
}
</style>
