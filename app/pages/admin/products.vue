<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '../../stores/useProductStore'
import type { Product } from '~/types/Product'

definePageMeta({ ssr: false })

const productStore = useProductStore()

const form = ref<Omit<Product, 'id'> & { id?: string }>({
  name: '',
  price: 0,
  categoryId: '',
  stock: 0,
  image: '',
  description: '',
})

const editing = ref(false)

onMounted(() => {
  productStore.fetchProducts()
})

const submit = async () => {
  if (editing.value && form.value.id) {
    await productStore.updateProduct(form.value as Product)
  } else {
    await productStore.addProduct(form.value)
  }

  resetForm()
}

const editProduct = (p: Product) => {
  form.value = { ...p }
  editing.value = true
}

const resetForm = () => {
  form.value = {
    name: '',
    price: 0,
    categoryId: '',
    stock: 0,
    image: '',
    description: '',
  }
  editing.value = false
}
</script>

<template>
  <div style="padding: 24px; max-width: 700px">
    <h1>Admin – Ürün Yönetimi</h1>

    <h3>{{ editing ? 'Ürün Güncelle' : 'Yeni Ürün Ekle' }}</h3>

    <input v-model="form.name" placeholder="Ürün adı" />
    <input v-model.number="form.price" placeholder="Fiyat" type="number" />
    <input v-model="form.categoryId" placeholder="Kategori ID" />
    <input v-model.number="form.stock" placeholder="Stok" type="number" />
    <input v-model="form.image" placeholder="Görsel yolu" />
    <textarea v-model="form.description" placeholder="Açıklama" />

    <br /><br />

    <button @click="submit">
      {{ editing ? 'Güncelle' : 'Ekle' }}
    </button>

    <hr />

    <h3>Ürünler</h3>
    <ul>
      <li v-for="p in productStore.products" :key="p.id">
        {{ p.name }} – {{ p.price }} ₺
        <button @click="editProduct(p)">Düzenle</button>
      </li>
    </ul>
  </div>
</template>
