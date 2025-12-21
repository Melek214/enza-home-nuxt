<template>
  <div class="admin-layout">
    <header class="admin-header">
      <h2>Admin Panel</h2>
      <NuxtLink to="/">Siteye Git</NuxtLink>
    </header>

    <main class="admin-content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  min-height: 100vh;
  background: #0f172a;
  color: white;
}

.admin-header {
  padding: 16px;
  background: #020617;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-content {
  padding: 24px;
}
</style>
