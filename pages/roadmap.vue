<template>
  <div>
    <PageHeader
      eyebrow="Roadmap"
      title="Roadmap des événements"
      lead="Notre planning d'événements passés, en cours et à venir. Suivez l'évolution de Cross Kultur et ne ratez aucune aventure."
    >
      <!-- Filtres -->
      <div class="inline-flex flex-wrap gap-1 rounded-lg border border-zinc-200 bg-white p-1" role="tablist">
        <button
          v-for="filter in filters"
          :key="filter.value"
          type="button"
          role="tab"
          :aria-selected="activeFilter === filter.value"
          :class="[
            'rounded-md px-4 py-2 text-sm font-medium transition-colors',
            activeFilter === filter.value ? 'bg-zinc-950 text-white' : 'text-zinc-600 hover:text-zinc-950'
          ]"
          @click="filterEvents(filter.value)"
        >
          {{ filter.label }}
        </button>
      </div>
    </PageHeader>

    <section class="section !pt-12">
      <div class="container-page">
        <ol class="relative border-l border-zinc-200 sm:ml-32">
          <li
            v-for="event in filteredEvents"
            :key="event.id"
            class="relative pb-10 pl-8 last:pb-0"
          >
            <!-- Point -->
            <span
              :class="[
                'absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ring-4 ring-white',
                getEventStatusColor(event.status)
              ]"
            ></span>

            <!-- Date (colonne de gauche sur ordinateur) -->
            <p class="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-zinc-500 sm:absolute sm:-left-32 sm:top-1 sm:mb-0 sm:w-24 sm:text-right">
              {{ event.date ? formatDate(event.date) : 'Date à venir' }}
            </p>

            <NuxtLink
              :to="`/evenements/${event.slug}`"
              class="group card flex flex-col gap-5 p-5 transition-colors hover:border-zinc-400 sm:flex-row sm:items-center"
            >
              <img
                v-if="event.imageUrl"
                :src="event.imageUrl"
                :alt="event.title"
                loading="lazy"
                class="aspect-[16/10] w-full rounded-md object-cover sm:w-40"
              >
              <div class="min-w-0 flex-1">
                <StatusBadge :status="event.status" class="mb-3" />
                <h3 class="heading-3">{{ event.title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-zinc-600">{{ event.description }}</p>
                <p v-if="event.location" class="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                  <UiIcon name="pin" size="sm" />
                  {{ event.location }}
                </p>
              </div>
              <UiIcon name="arrow-right" class="hidden shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-950 sm:block" />
            </NuxtLink>
          </li>
        </ol>

        <p v-if="!filteredEvents.length" class="text-zinc-500">Aucun événement dans cette catégorie pour le moment.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { events } from '~/data/events.js'

useSeoMeta({
  title: 'Roadmap - Cross Kultur',
  ogTitle: 'Roadmap - Cross Kultur',
  description: 'Découvrez la roadmap des événements Cross Kultur. Événements passés, en cours et à venir.',
  ogDescription: 'Découvrez la roadmap des événements Cross Kultur. Événements passés, en cours et à venir.',
})

const filters = [
  { value: 'all', label: 'Tous' },
  { value: 'upcoming', label: 'À venir' },
  { value: 'ongoing', label: 'En cours' },
  { value: 'past', label: 'Passés' }
]

const activeFilter = ref('all')
const allEvents = ref(events)

const filteredEvents = computed(() => {
  if (activeFilter.value === 'all') return allEvents.value
  return allEvents.value.filter(event => event.status === activeFilter.value)
})

const filterEvents = (filter) => {
  activeFilter.value = filter
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

const getEventStatusColor = (status) => {
  switch (status) {
    case 'upcoming': return 'bg-brand-violet'
    case 'ongoing': return 'bg-emerald-400'
    case 'past': return 'bg-zinc-600'
    default: return 'bg-zinc-600'
  }
}
</script>
