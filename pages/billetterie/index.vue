<template>
  <div>
    <PageHeader
      eyebrow="Billetterie"
      title="Réservez votre place"
      lead="Billets pour nos événements, paiement sécurisé et billet électronique envoyé par email."
    />

    <section class="section !pt-12">
      <div class="container-page">
        <!-- Chargement -->
        <div v-if="loading" class="flex items-center gap-3 py-12 text-zinc-600">
          <span class="h-5 w-5 animate-spin rounded-full border-2 border-zinc-200 border-t-zinc-900"></span>
          Chargement des événements...
        </div>

        <!-- Événements -->
        <div v-else-if="events && events.length > 0" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="event in events" :key="event.id" class="card flex flex-col overflow-hidden">
            <div class="relative aspect-[16/10] bg-zinc-100">
              <img v-if="event.imageUrl" :src="event.imageUrl" :alt="event.title" class="h-full w-full object-cover">
              <span class="badge absolute left-3 top-3">
                <span :class="['h-1.5 w-1.5 rounded-full', getStatusDot(event.status, event.availableTickets)]"></span>
                {{ getStatusText(event.status, event.availableTickets) }}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-6">
              <h3 class="heading-3">{{ event.title }}</h3>
              <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">{{ event.description }}</p>

              <ul class="mb-6 mt-5 space-y-2 text-sm text-zinc-600">
                <li class="flex items-center gap-2">
                  <UiIcon name="calendar" size="sm" class="text-zinc-500" />
                  {{ formatDate(event.date, event.timeLabel) }}
                </li>
                <li v-if="event.location" class="flex items-center gap-2">
                  <UiIcon name="pin" size="sm" class="text-zinc-500" />
                  {{ event.location }}
                </li>
                <li class="flex items-center gap-2">
                  <UiIcon name="users" size="sm" class="text-zinc-500" />
                  {{ event.availableTickets }} place{{ event.availableTickets > 1 ? 's' : '' }} disponible{{ event.availableTickets > 1 ? 's' : '' }}
                </li>
              </ul>

              <div class="mt-auto flex items-center justify-between border-t border-zinc-200 pt-5">
                <p class="font-display text-2xl font-semibold text-zinc-950">
                  <span v-if="event.oldPrice" class="mr-1.5 text-base font-normal text-zinc-400 line-through">{{ event.oldPrice }}€</span>
                  {{ event.price === 0 ? 'Gratuit' : `${event.price}€` }}
                </p>
                <button
                  type="button"
                  :disabled="event.availableTickets === 0"
                  :class="event.availableTickets === 0 ? 'btn-secondary' : 'btn-solid'"
                  @click="goToEvent(event.slug)"
                >
                  {{ event.availableTickets === 0 ? 'Complet' : 'Réserver' }}
                </button>
              </div>
            </div>
          </article>
        </div>

        <!-- Aucun événement -->
        <div v-else class="card flex flex-col items-center px-6 py-16 text-center">
          <UiIcon name="ticket" size="lg" class="text-zinc-500" />
          <h3 class="heading-3 mt-4">Aucun événement disponible</h3>
          <p class="mt-1 text-sm text-zinc-600">De nouveaux événements seront bientôt disponibles.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Événements dont la billetterie est gérée hors base de données (vente sur Billetweb)
const STATIC_EVENTS = [
  {
    id: 'winter-cup-2027',
    slug: 'winter-cup-2027',
    title: 'Winter Cup IRL',
    description: 'Tournoi de basket-ball inspiré de mangas tels que Kuroko no Basket et Slam Dunk.',
    date: '2027-01-30T12:00:00.000Z',
    timeLabel: '12h',
    location: 'Le Prisme',
    imageUrl: '/winter_cup.png',
    status: 'upcoming',
    price: 10,
    oldPrice: 15,
    availableTickets: 100
  }
]

const events = ref([])
const loading = ref(true)

// On n'affiche que les événements à venir
const isUpcoming = (event) => new Date(event.date) >= new Date()

const loadEvents = async () => {
  let dbEvents = []
  try {
    loading.value = true
    const response = await $fetch('/api/events')
    if (response && response.success && response.events) {
      dbEvents = response.events
    }
  } catch (error) {
    dbEvents = []
  } finally {
    const staticSlugs = STATIC_EVENTS.map(event => event.slug)
    events.value = [
      ...STATIC_EVENTS,
      ...dbEvents.filter(event => !staticSlugs.includes(event.slug))
    ].filter(isUpcoming)
    loading.value = false
  }
}

const formatDate = (dateString, timeLabel = '14h') => {
  const formattedDate = new Date(dateString).toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  return `${formattedDate} à ${timeLabel}`
}

const getStatusDot = (status, availableTickets) => {
  if (availableTickets === 0) return 'bg-red-400'
  if (status === 'upcoming') return 'bg-brand-violet'
  if (status === 'active') return 'bg-emerald-400'
  return 'bg-zinc-500'
}

const getStatusText = (status, availableTickets) => {
  if (availableTickets === 0) return 'Complet'
  if (status === 'upcoming') return 'Bientôt'
  if (status === 'active') return 'En cours'
  return 'Disponible'
}

const goToEvent = (slug) => {
  navigateTo(`/billetterie/${slug}`)
}

useSeoMeta({
  title: 'Billetterie - Cross Kultur',
  description: 'Réservez votre place pour nos événements.',
})

onMounted(() => {
  loadEvents()
})
</script>
