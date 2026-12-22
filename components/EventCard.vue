<template>
  <article
    class="group card flex cursor-pointer flex-col overflow-hidden transition-colors duration-200 hover:border-zinc-400 focus-visible:border-brand-blue focus-visible:outline-none"
    tabindex="0"
    role="link"
    @click="$emit('click')"
    @keydown.enter="$emit('click')"
  >
    <!-- Visuel -->
    <div v-if="imageGradient || imageUrl" class="relative aspect-[16/10] overflow-hidden bg-zinc-100">
      <div v-if="imageGradient" :class="['absolute inset-0', imageGradient]"></div>
      <img
        v-else-if="imageUrl"
        :src="imageUrl"
        :alt="title"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      >
      <StatusBadge v-if="status" :status="status" class="absolute left-3 top-3" />
    </div>

    <!-- Contenu -->
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <p v-if="date || location" class="mb-2 flex flex-wrap gap-x-2 text-xs font-medium uppercase tracking-[0.12em] text-zinc-500">
        <span v-if="date">{{ formatDate(date) }}</span>
        <span v-if="date && location" aria-hidden="true">·</span>
        <span v-if="location">{{ location }}</span>
      </p>

      <h3 class="heading-3">{{ title }}</h3>
      <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">{{ description }}</p>

      <slot name="extra-info">
        <p v-if="participants" class="mt-4 flex items-center gap-2 text-xs text-zinc-500">
          <UiIcon name="users" size="sm" />
          {{ participants }} participants
        </p>
      </slot>

      <div v-if="tags && tags.length" class="mt-4 flex flex-wrap gap-1.5">
        <span
          v-for="tag in tags.slice(0, 3)"
          :key="tag"
          class="rounded border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600"
        >
          {{ tag }}
        </span>
      </div>

      <slot name="action-button">
        <div v-if="actionText" class="mt-auto pt-5">
          <span class="link-arrow">
            {{ actionText }}
            <UiIcon name="arrow-right" size="sm" class="transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </slot>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageGradient: { type: String, default: null },
  imageUrl: { type: String, default: null },
  status: {
    type: String,
    default: null,
    validator: (value) => ['upcoming', 'ongoing', 'past', 'completed'].includes(value) || !value
  },
  date: { type: String, default: null },
  location: { type: String, default: null },
  participants: { type: [Number, String], default: null },
  tags: { type: Array, default: () => [] },
  actionText: { type: String, default: null }
})

defineEmits(['click'])

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>
