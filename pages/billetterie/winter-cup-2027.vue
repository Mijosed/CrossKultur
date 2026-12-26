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
        <!-- Billetterie ouverte -->
        <div v-if="!ticketingClosed" class="card overflow-hidden">
          <div class="flex items-center justify-between border-b border-zinc-200 p-6 sm:p-8">
            <div>
              <p class="eyebrow">Billet spectateur</p>
              <h2 class="heading-2 mt-2">Réservez votre place</h2>
            </div>
            <p class="text-right">
              <span class="mr-1.5 font-display text-lg text-zinc-400 line-through">15€</span>
              <span class="font-display text-3xl font-semibold text-zinc-950">10€</span>
              <span class="block text-xs text-zinc-500">premières places, puis 15€</span>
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
import { ref, onMounted } from 'vue'

// ── Configuration Winter Cup IRL ───────────────────────────
const EVENT_TITLE = 'Winter Cup IRL'
const EVENT_DATE_LABEL = 'Samedi 30 janvier 2027 · portes 12h, début 13h'
const EVENT_DATE_SHORT = 'Samedi 30 janvier · Ouverture des portes : 12h'
const TICKETING_URL = 'https://www.billetweb.fr/winter-cup-irl'

// La billetterie est ouverte jusqu'à cette date, puis affichée comme fermée
const TICKETING_END_DATE = new Date('2027-01-30T23:59:59')
// ────────────────────────────────────────────────────────────

const heroMeta = [
  { icon: 'calendar', label: EVENT_DATE_LABEL },
  { icon: 'pin', label: 'Le Prisme' },
  { icon: 'users', label: '100 places' }
]

const ticketingClosed = ref(false)

useSeoMeta({
  title: 'Winter Cup IRL - Billetterie Cross Kultur',
  description: 'Billets spectateurs pour la Winter Cup IRL, tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk.'
})

onMounted(() => {
  ticketingClosed.value = new Date() > TICKETING_END_DATE
})
</script>
