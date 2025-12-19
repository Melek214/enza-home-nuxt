<script setup lang="ts">

definePageMeta({ 
  layout: 'admin',
  ssr: false })

import { ref, onMounted } from 'vue'
import { useProductStore } from '@/stores/useProductStore'
import { useCategoryStore } from '@/stores/useCategoryStore'
import type { Product } from '@/types/Product'

const productStore = useProductStore()
const categoryStore = useCategoryStore()

/* =========================
   FORM STATE
========================= */
// Ürün ekleme / düzenleme formu
// id sadece düzenleme modunda kullanılır
const form = ref<Omit<Product, 'id'> & { id?: string }>({
  name: '',
  price: 0,
  categoryId: '',
  stock: 0,
  image: '',
  description: '',
})

// Düzenleme modunda mıyız?
const editing = ref(false)

/* =========================
   SAYFA AÇILINCA
   ÜRÜNLER + KATEGORİLER
========================= */
onMounted(async () => {
  await Promise.all([
    productStore.fetchProducts(),
    categoryStore.fetchCategories()
  ])
})

/* =========================
   FORM GÖNDERME
========================= */
const submit = async () => {
  // Zorunlu alan kontrolü
  if (!form.value.name || !form.value.categoryId) {
    alert('Ürün adı ve kategori zorunlu')
    return
  }

  // Düzenleme
  if (editing.value && form.value.id) {
    await productStore.updateProduct(form.value as Product)
  }
  // Yeni ürün ekleme
  else {
    await productStore.addProduct(form.value)
  }

  resetForm()
}


   //ÜRÜN DÜZENLEME
const editProduct = (p: Product) => {
  form.value = { ...p }
  editing.value = true
}

/* =========================
   ÜRÜN SİLME
========================= */
const removeProduct = async (id: string) => {
  const ok = confirm('Bu ürünü silmek istediğine emin misin?')
  if (!ok) return

  await productStore.deleteProduct(id)
}



   //FORM RESET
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
    <input v-model.number="form.price" type="number" placeholder="Fiyat" />

    <!-- KATEGORİ SEÇİMİ -->
    <select v-model="form.categoryId">
      <option value="" disabled>Kategori seç</option>
      <option
        v-for="c in categoryStore.categories"
        :key="c.id"
        :value="c.id"
      >
        {{ c.name }}
      </option>
    </select>

    <input v-model.number="form.stock" type="number" placeholder="Stok" />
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
        <button @click="editProduct(p)">Düzenle </button>

        <button
          style="color: red"
          @click="removeProduct(p.id)"
        >
          Sil
        </button>
      </li>
    </ul>
  </div>
</template>
