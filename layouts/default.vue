<template>
  <!-- Pages publiques : thème clair du site. Admin / scanner : on garde leur style. -->
  <div :class="isBackOffice ? 'min-h-screen bg-gray-50' : 'flex min-h-screen flex-col bg-white font-inter text-zinc-900 antialiased'">
    <Navigation />

    <main :class="isBackOffice ? '' : 'flex-1'">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<script setup>
const route = useRoute()

const isBackOffice = computed(() =>
  route.path.startsWith('/admin') || route.path.startsWith('/scanner')
)
</script>
