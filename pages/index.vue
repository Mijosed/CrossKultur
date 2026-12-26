<template>
  <div>
    <!-- Popup Winter Cup -->
    <Transition name="popup" appear>
      <div
        v-if="showWinterCupBanner"
        class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
        @click.self="closeBanner"
      >
        <div class="card relative w-full max-w-md overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="popup-title">
          <button
            type="button"
            class="absolute right-3 top-3 z-10 rounded-md bg-white/80 p-1.5 text-zinc-700 hover:text-zinc-950"
            aria-label="Fermer le popup"
            @click="closeBanner"
          >
            <UiIcon name="close" />
          </button>

          <img src="/winter_cup.png" alt="" class="aspect-[16/9] w-full object-cover">

          <div class="p-6">
            <p class="eyebrow mb-2">Prochain événement</p>
            <h3 id="popup-title" class="heading-2">{{ winterCup.title }}</h3>
            <p class="mt-3 flex items-center gap-2 text-sm text-zinc-700">
              <UiIcon name="calendar" size="sm" class="text-brand-blue" />
              {{ winterCup.dateLabel }}
              <span class="text-zinc-300">·</span>
              {{ winterCup.location }}
            </p>

            <div class="mt-6 flex gap-3">
              <button type="button" class="btn-secondary flex-1" @click="closeBanner">Plus tard</button>
              <NuxtLink to="/evenements/winter-cup-2027" class="btn-primary flex-1" @click="closeBanner">Découvrir</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Hero -->
    <section class="relative isolate overflow-hidden border-b border-zinc-200">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-blue/10 blur-[120px]"></div>
        <div class="absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-brand-violet/10 blur-[120px]"></div>
      </div>

      <div class="container-page py-24 sm:py-32 lg:py-40">
        <p class="eyebrow mb-6">Association pop culture · Île-de-France</p>
        <h1 class="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
          La pop culture,<br>
          <span class="text-gradient">transposée dans la réalité.</span>
        </h1>
        <p class="lead mt-6 max-w-xl">
          Cross Kultur transforme l'univers de la pop culture en expériences réelles : tournois,
          compétitions et événements inspirés des mangas que vous aimez.
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <NuxtLink to="/evenements" class="btn-solid">
            Découvrir nos événements
            <UiIcon name="arrow-right" size="sm" />
          </NuxtLink>
          <NuxtLink to="/contact" class="btn-secondary">Rejoindre l'aventure</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Événement à la une -->
    <section class="section">
      <div class="container-page">
        <div class="card grid overflow-hidden lg:grid-cols-2">
          <div class="relative aspect-[16/10] lg:aspect-auto">
            <img src="/winter_cup.png" alt="Winter Cup" class="absolute inset-0 h-full w-full object-cover">
          </div>
          <div class="flex flex-col justify-center p-8 sm:p-12">
            <p class="eyebrow mb-4">À la une</p>
            <h2 class="font-display text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">{{ winterCup.title }}</h2>
            <p class="lead mt-4">
              Tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk. Des matchs intenses
              et une ambiance de compétition authentique.
            </p>

            <dl class="mt-8 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-6 text-sm sm:grid-cols-3">
              <div>
                <dt class="text-zinc-500">Date</dt>
                <dd class="mt-1 font-medium text-zinc-950">{{ winterCup.dateShort }}</dd>
              </div>
              <div>
                <dt class="text-zinc-500">Lieu</dt>
                <dd class="mt-1 font-medium text-zinc-950">{{ winterCup.location }}</dd>
              </div>
              <div>
                <dt class="text-zinc-500">Horaires</dt>
                <dd class="mt-1 font-medium text-zinc-950">12h – 19h30</dd>
              </div>
            </dl>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <NuxtLink to="/evenements/winter-cup-2027" class="btn-primary">Participer</NuxtLink>
              <NuxtLink to="/billetterie/winter-cup-2027" class="btn-secondary">
                <UiIcon name="ticket" size="sm" />
                Billetterie
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Qui sommes-nous -->
    <section class="section border-y border-zinc-200 bg-zinc-50">
      <div class="container-page">
        <div class="max-w-2xl">
          <p class="eyebrow mb-4">Qui sommes-nous</p>
          <h2 class="heading-2">Une association qui donne vie à la pop culture.</h2>
          <p class="lead mt-4">
            Cross Kultur est une association passionnée qui donne vie à la pop culture à travers des
            événements immersifs et créatifs.
          </p>
        </div>

        <div class="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 md:grid-cols-3">
          <div v-for="(pillar, index) in pillars" :key="pillar.title" class="bg-white p-8">
            <span class="font-display text-sm font-semibold text-brand-blue">0{{ index + 1 }}</span>
            <h3 class="heading-3 mt-6">{{ pillar.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-zinc-600">{{ pillar.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Prochains événements -->
    <section class="section">
      <div class="container-page">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow mb-4">Agenda</p>
            <h2 class="heading-2">Prochains événements</h2>
            <p class="lead mt-3">Nos prochaines aventures basées sur la pop culture, en préparation.</p>
          </div>
          <NuxtLink to="/evenements" class="link-arrow shrink-0">
            Voir tous les événements
            <UiIcon name="arrow-right" size="sm" />
          </NuxtLink>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <EventCard
            v-for="event in upcomingEvents"
            :key="event.id"
            :title="event.title"
            :description="event.shortDescription"
            :image-gradient="event.imageGradient"
            :image-url="event.imageUrl"
            :status="event.status"
            :date="event.date"
            :location="event.location"
            :tags="event.tags"
            :action-text="getActionText(event.status)"
            @click="$router.push(`/evenements/${event.slug}`)"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { events } from '~/data/events.js'

// Événement mis en avant
const winterCup = {
  title: 'Winter Cup IRL',
  dateLabel: 'Samedi 30 janvier 2027',
  dateShort: '30 janvier 2027',
  location: 'Le Prisme'
}

const pillars = [
  {
    title: 'Événements immersifs',
    text: 'Des expériences uniques qui transportent les participants dans leurs univers préférés.'
  },
  {
    title: 'Communauté',
    text: 'Une communauté bienveillante de passionnés qui partagent leur amour des mangas.'
  },
  {
    title: 'Innovation',
    text: "Des concepts créatifs et novateurs pour repenser l'expérience pop culture dans la réalité."
  }
]

// État du popup Winter Cup
const showWinterCupBanner = ref(false)

const closeBanner = () => {
  showWinterCupBanner.value = false
}

// Afficher le popup une fois par session, après un court délai
onMounted(() => {
  const popupShownThisSession = sessionStorage.getItem('winterCup2027PopupShown')
  if (!popupShownThisSession) {
    setTimeout(() => {
      showWinterCupBanner.value = true
      sessionStorage.setItem('winterCup2027PopupShown', 'true')
    }, 2000)
  }
})

// Les 3 prochains événements à venir
const upcomingEvents = computed(() => {
  return events
    .filter(event => event.status === 'upcoming')
    .slice(0, 3)
})

const getActionText = (status) => {
  switch (status) {
    case 'upcoming': return 'En savoir plus'
    case 'ongoing': return 'Rejoindre'
    case 'past': return 'Voir détails'
    default: return 'Découvrir'
  }
}

useSeoMeta({
  title: 'Cross Kultur - Association Pop Culture & Événements',
  ogTitle: 'Cross Kultur - Association Pop Culture & Événements',
  description: "Cross Kultur organise des événements inspirés de l'univers de la pop culture, transposés dans la réalité.",
  ogDescription: 'Cross Kultur organise des événements inspirés de situations et univers présents dans la pop culture, transposés dans la réalité.',
})
</script>

<style scoped>
.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.25s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}
</style>
