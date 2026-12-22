<template>
  <section class="border-b border-zinc-200">
    <div class="container-page pb-10 pt-8 sm:pb-14">
      <NuxtLink
        :to="backTo"
        class="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-zinc-950"
      >
        <UiIcon name="arrow-left" size="sm" />
        {{ backLabel }}
      </NuxtLink>

      <div class="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-2">
        <div>
          <StatusBadge v-if="status" :status="status" class="mb-5" />
          <h1 class="heading-1">{{ title }}</h1>
          <p v-if="lead" class="lead mt-4">{{ lead }}</p>

          <dl v-if="meta.length" class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-700">
            <div v-for="item in meta" :key="item.label" class="flex items-center gap-2">
              <dt class="sr-only">{{ item.icon }}</dt>
              <UiIcon :name="item.icon" size="sm" class="text-brand-blue" />
              <dd>{{ item.label }}</dd>
            </div>
          </dl>

          <div v-if="$slots.actions" class="mt-8 flex flex-wrap gap-3">
            <slot name="actions" />
          </div>
        </div>

        <!-- Visuel -->
        <div class="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
          <img v-if="image" :src="image" :alt="title" class="aspect-[16/10] w-full object-cover">
          <div v-else class="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand-blue/10 to-brand-violet/15">
            <img src="/logo-mark-dark.png" alt="" class="h-16 w-auto opacity-20">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: null },
  image: { type: String, default: null },
  status: { type: String, default: null },
  meta: { type: Array, default: () => [] }, // [{ icon: 'calendar', label: '...' }]
  backTo: { type: String, default: '/evenements' },
  backLabel: { type: String, default: 'Tous les événements' }
})
</script>
