<script setup lang="ts">
import { useCartStore } from '@/stores/useCartStore'

definePageMeta({
  ssr: false,
  layout: 'plain'
})

// 🛒 Sepet store
const cartStore = useCartStore()
</script>

<template>
  <div style="padding: 24px; max-width: 800px; margin: auto">
    <h1>Sepet</h1>

    <!-- Sepet boşsa -->
    <p v-if="cartStore.items.length === 0">
      Sepetiniz boş.
    </p>

    <!-- Sepet doluysa -->
    <div v-else>
      <ul>
        <li
          v-for="item in cartStore.items"
          :key="item.product.id"
          style="margin-bottom: 12px"
        >
          <strong>{{ item.product.name }}</strong>
          <br />
          Fiyat: {{ item.product.price }} ₺
          <br />
          Adet: {{ item.quantity }}

          <div style="margin-top: 4px">
            <button @click="cartStore.decrease(item.product.id)">-</button>
            <button @click="cartStore.increase(item.product.id)">+</button>
            <button @click="cartStore.removeFromCart(item.product.id)">
              Sil
            </button>
          </div>
        </li>
      </ul>

      <hr />

      <p><strong>Toplam Adet:</strong> {{ cartStore.totalQuantity }}</p>
      <p><strong>Toplam Tutar:</strong> {{ cartStore.totalPrice }} ₺</p>

      <button @click="cartStore.clearCart">
        Sepeti Temizle
      </button>
    </div>
  </div>
</template>
