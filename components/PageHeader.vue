<template>
  <header class="border-b border-zinc-200">
    <div class="container-page py-14 sm:py-20">
      <p v-if="eyebrow" class="eyebrow mb-4">{{ eyebrow }}</p>
      <h1 class="heading-1 max-w-3xl">{{ title }}</h1>
      <p v-if="lead" class="lead mt-5 max-w-2xl">{{ lead }}</p>
      <div v-if="$slots.default" class="mt-8">
        <slot />
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: null },
  title: { type: String, required: true },
  lead: { type: String, default: null }
})
</script>
