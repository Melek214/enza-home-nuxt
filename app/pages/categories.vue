<script setup lang="ts">
import { onMounted } from 'vue'
import { useCategoryStore } from '../stores/useCategoryStore'

const categoryStore = useCategoryStore()

onMounted(async () => {
  try {
    await categoryStore.fetchCategories()
  } catch (err) {
    console.error('Kategori çekme hatası:', err)
  }
})
</script>

<template>
  <div style="padding: 24px">
    <h1>Kategoriler</h1>

    <div v-if="categoryStore.loading">
      Yükleniyor...
    </div>

    <ul v-else>
      <li
        v-for="c in categoryStore.categories"
        :key="c.id"
      >
        <NuxtLink :to="`/category/${c.id}`">
          {{ c.name }}
        </NuxtLink>
      </li>

      <li v-if="!categoryStore.categories.length">
        Kategori bulunamadı.
      </li>
    </ul>
  </div>
</template>

