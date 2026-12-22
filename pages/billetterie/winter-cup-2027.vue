<template>
  <div>
    <EventHero
      :title="EVENT_TITLE"
      lead="Tournoi de basket-ball inspiré de mangas tels que Kuroko no Basket et Slam Dunk."
      image="/winter_cup.png"
      status="upcoming"
      :meta="heroMeta"
      back-to="/billetterie"
      back-label="Retour à la billetterie"
    />

    <section class="section !pt-12">
      <div class="container-page max-w-2xl">
        <!-- Billetterie pas encore programmée -->
        <div v-if="!ticketingStartDate" class="panel text-center">
          <UiIcon name="ticket" size="lg" class="mx-auto text-brand-blue" />
          <h2 class="heading-2 mt-4">Billetterie bientôt disponible</h2>
          <p class="lead mt-3">
            Les billets spectateurs pour la {{ EVENT_TITLE }} seront mis en vente prochainement.
            Suivez-nous sur Instagram pour être prévenu de l'ouverture.
          </p>
          <a href="https://www.instagram.com/crosskultur.fr/" target="_blank" rel="noopener noreferrer" class="btn-secondary mt-6">
            Suivre @crosskultur.fr
            <UiIcon name="external" size="sm" />
          </a>
        </div>

        <!-- Compte à rebours avant ouverture -->
        <div v-else-if="!ticketingOpen && !ticketingClosed" class="panel text-center">
          <p class="eyebrow">Ouverture de la billetterie</p>
          <h2 class="heading-2 mt-3">La billetterie ouvre dans</h2>

          <div class="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
            <div v-for="unit in countdown" :key="unit.label" class="rounded-md border border-zinc-200 bg-zinc-50 py-4">
              <div class="font-display text-3xl font-semibold tabular-nums text-zinc-950 sm:text-4xl">{{ unit.value }}</div>
              <div class="mt-1 text-xs uppercase tracking-[0.12em] text-zinc-500">{{ unit.label }}</div>
            </div>
          </div>

          <p class="mt-6 text-sm text-zinc-600">
            Ouverture le {{ ticketingStartDate.toLocaleDateString('fr-FR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }) }}. Les places sont limitées.
          </p>
        </div>

        <!-- Billetterie ouverte -->
        <div v-else-if="ticketingOpen && !ticketingClosed" class="card overflow-hidden">
          <div class="flex items-center justify-between border-b border-zinc-200 p-6 sm:p-8">
            <div>
              <p class="eyebrow">Billet spectateur</p>
              <h2 class="heading-2 mt-2">Réservez votre place</h2>
            </div>
            <p class="text-right">
              <span class="font-display text-3xl font-semibold text-zinc-950">5€</span>
              <span class="block text-xs text-zinc-500">par billet</span>
            </p>
          </div>

          <div class="p-6 sm:p-8">
            <p class="text-sm text-zinc-700">Billets pour regarder l'événement {{ EVENT_TITLE }}.</p>

            <ul class="mt-5 grid grid-cols-1 gap-3 text-sm text-zinc-600 sm:grid-cols-3">
              <li class="flex items-center gap-2">
                <UiIcon name="clock" size="sm" class="text-brand-blue" />
                {{ EVENT_DATE_SHORT }}
              </li>
              <li class="flex items-center gap-2">
                <UiIcon name="pin" size="sm" class="text-brand-blue" />
                Le Prisme
              </li>
              <li class="flex items-center gap-2">
                <UiIcon name="users" size="sm" class="text-brand-blue" />
                Places limitées
              </li>
            </ul>

            <a :href="TICKETING_URL" target="_blank" rel="noopener noreferrer" class="btn-primary mt-8 w-full !py-4 text-base">
              Réserver ma place
              <UiIcon name="external" size="sm" />
            </a>

            <p class="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
              <UiIcon name="lock" size="sm" />
              Paiement sécurisé · Billet électronique envoyé par email
            </p>
          </div>
        </div>

        <!-- Billetterie fermée -->
        <div v-else class="panel text-center">
          <h2 class="heading-2">Billetterie fermée</h2>
          <p class="lead mt-3">La vente de billets pour la {{ EVENT_TITLE }} est terminée.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

// ── Configuration Winter Cup 2027 ───────────────────────────
const EVENT_TITLE = 'Winter Cup 2027'
const EVENT_DATE_LABEL = 'Samedi 30 janvier 2027 à 14h'
const EVENT_DATE_SHORT = 'Samedi 30 janvier à 14h'
const TICKETING_URL = 'https://www.billetweb.fr/winter-cup'

// Date d'ouverture de la billetterie : null = pas encore décidée (« bientôt disponible »).
// Exemple pour l'ouvrir : ref(new Date('2027-01-10T18:00:00'))
const ticketingStartDate = ref(null)
const ticketingEndDate = ref(new Date('2027-01-30T23:59:59')) // Fermeture de la billetterie
// ────────────────────────────────────────────────────────────

const currentTime = ref(new Date())
let timerInterval = null

const heroMeta = [
  { icon: 'calendar', label: EVENT_DATE_LABEL },
  { icon: 'pin', label: 'Le Prisme' },
  { icon: 'users', label: '100 places' }
]

const timeLeft = computed(() => {
  if (!ticketingStartDate.value) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  const diff = ticketingStartDate.value.getTime() - currentTime.value.getTime()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000)
  }
})

const countdown = computed(() => [
  { label: 'Jours', value: timeLeft.value.days },
  { label: 'Heures', value: timeLeft.value.hours },
  { label: 'Min', value: timeLeft.value.minutes },
  { label: 'Sec', value: timeLeft.value.seconds }
])

const ticketingOpen = computed(() => {
  if (!ticketingStartDate.value) return false
  return currentTime.value >= ticketingStartDate.value && currentTime.value <= ticketingEndDate.value
})

const ticketingClosed = computed(() => currentTime.value > ticketingEndDate.value)

useSeoMeta({
  title: 'Winter Cup 2027 - Billetterie Cross Kultur',
  description: 'Billets spectateurs pour la Winter Cup 2027, tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk.'
})

onMounted(() => {
  timerInterval = setInterval(() => {
    currentTime.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})
</script>
