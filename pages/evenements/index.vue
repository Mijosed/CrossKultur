<template>
  <div>
    <PageHeader
      eyebrow="Événements"
      title="Nos événements"
      lead="Plongez dans des expériences uniques où vos mangas préférés prennent vie. Chaque événement est conçu pour vous faire vivre une aventure inoubliable."
    />

    <section class="section !pt-12">
      <div class="container-page">
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <EventCard
            v-for="event in sortedEvents"
            :key="event.id"
            :title="event.title"
            :description="event.shortDescription"
            :image-gradient="event.imageGradient"
            :image-url="event.imageUrl"
            :status="event.status"
            :date="event.date"
            :location="event.location"
            :tags="event.tags"
            action-text="Voir l'événement"
            @click="goToEventDetail(event.slug)"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { events } from '~/data/events.js'

useSeoMeta({
  title: 'Événements - Cross Kultur',
  ogTitle: 'Événements - Cross Kultur',
  description: 'Découvrez tous nos événements inspirés des mangas. Expériences immersives et aventures uniques.',
  ogDescription: 'Découvrez tous nos événements inspirés des mangas. Expériences immersives et aventures uniques.',
})

// À venir en premier, puis les événements passés
const sortedEvents = computed(() => [
  ...events.filter(event => event.status !== 'past'),
  ...events.filter(event => event.status === 'past')
])

const goToEventDetail = (slug) => {
  navigateTo(`/evenements/${slug}`)
}
</script>
