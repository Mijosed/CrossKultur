<template>
  <header class="sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur-md">
    <nav class="container-page flex h-16 items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-3" @click="closeMobileMenu">
        <img src="/logo-mark-dark.png" alt="" class="h-7 w-auto">
        <span class="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-zinc-950">Cross Kultur</span>
      </NuxtLink>

      <!-- Desktop -->
      <div class="hidden items-center gap-8 md:flex">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="nav-link">
          {{ link.label }}
        </NuxtLink>
        <NuxtLink to="/billetterie" class="btn-solid !px-4 !py-2">Billetterie</NuxtLink>
      </div>

      <!-- Bouton mobile -->
      <button
        type="button"
        class="-mr-2 rounded-md p-2 text-zinc-700 hover:text-zinc-950 md:hidden"
        :aria-expanded="isMobileMenuOpen"
        aria-label="Ouvrir le menu"
        @click="toggleMobileMenu"
      >
        <UiIcon :name="isMobileMenuOpen ? 'close' : 'menu'" size="lg" />
      </button>
    </nav>

    <!-- Mobile -->
    <div v-show="isMobileMenuOpen" class="border-t border-zinc-200 md:hidden">
      <div class="container-page flex flex-col py-3">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="mobile-nav-link"
          @click="closeMobileMenu"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink to="/billetterie" class="btn-solid mt-3" @click="closeMobileMenu">Billetterie</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/evenements', label: 'Événements' },
  { to: '/roadmap', label: 'Roadmap' },
  { to: '/contact', label: 'Contact' }
]

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<style scoped>
.nav-link {
  @apply text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950;
}

.nav-link.router-link-exact-active,
.nav-link.router-link-active:not([href='/']) {
  @apply text-zinc-950;
}

.mobile-nav-link {
  @apply border-b border-zinc-100 py-3 text-base font-medium text-zinc-700 transition-colors hover:text-zinc-950;
}

.mobile-nav-link.router-link-exact-active {
  @apply text-zinc-950;
}
</style>
