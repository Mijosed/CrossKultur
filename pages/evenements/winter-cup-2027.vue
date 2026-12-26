<template>
  <div>
    <EventHero
      title="Winter Cup IRL"
      lead="Tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk. Des matchs intenses avec une ambiance de compétition authentique."
      image="/winter_cup.png"
      status="upcoming"
      :meta="[
        { icon: 'calendar', label: 'Samedi 30 janvier 2027' },
        { icon: 'pin', label: 'Le Prisme' },
        { icon: 'clock', label: 'Portes : 12h – 19h30' }
      ]"
    >
      <template #actions>
        <button type="button" class="btn-primary" @click="openModal">
          <UiIcon name="user" size="sm" />
          Participer
        </button>
        <NuxtLink to="/billetterie/winter-cup-2027" class="btn-secondary">
          <UiIcon name="ticket" size="sm" />
          Billetterie spectateurs
        </NuxtLink>
      </template>
    </EventHero>

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- Contenu principal -->
        <div class="space-y-8 lg:col-span-2">
          <section class="panel">
            <h2 class="heading-2">À propos de l'événement</h2>
            <div class="prose-light mt-6">
              <p>
                Préparez-vous pour la Winter Cup, le tournoi de basket-ball le plus intense de l'année !
                Inspiré des univers légendaires de Kuroko no Basket et Slam Dunk, cet événement vous
                plongera dans l'atmosphère électrisante des gymnases japonais.
              </p>
              <p>
                Chaque équipe pourra créer des stratégies dignes des plus grands mangas de sport, et vivre
                l'intensité des matchs décisifs où chaque panier compte. L'esprit d'équipe et la
                persévérance seront vos meilleurs atouts !
              </p>
              <p>
                Que vous soyez un joueur expérimenté ou un débutant passionné, la Winter Cup offre une
                expérience unique où le sport rencontre l'univers manga dans une ambiance conviviale et
                compétitive.
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Programme de la journée</h2>
            <ol class="mt-6 divide-y divide-zinc-200">
              <li v-for="step in program" :key="step.time" class="grid grid-cols-1 gap-1 py-5 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <p class="font-display text-sm font-semibold text-brand-blue">{{ step.time }}</p>
                <div>
                  <h3 class="font-medium text-zinc-950">{{ step.title }}</h3>
                  <ul class="mt-1 space-y-0.5 text-sm text-zinc-600">
                    <li v-for="line in step.lines" :key="line">{{ line }}</li>
                  </ul>
                </div>
              </li>
            </ol>
          </section>

          <section class="panel">
            <h2 class="heading-2">Format du tournoi</h2>

            <!-- Chiffres clés -->
            <dl class="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-zinc-200 bg-zinc-200 sm:grid-cols-4">
              <div v-for="figure in keyFigures" :key="figure.label" class="bg-white p-4">
                <dd class="font-display text-3xl font-semibold text-zinc-950">{{ figure.value }}</dd>
                <dt class="mt-1 text-xs text-zinc-500">{{ figure.label }}</dt>
              </div>
            </dl>

            <ul class="mt-6 space-y-2.5 text-sm text-zinc-700">
              <li v-for="rule in formatRules" :key="rule" class="flex gap-2.5">
                <UiIcon name="check" size="sm" class="mt-0.5 shrink-0 text-brand-blue" />
                {{ rule }}
              </li>
            </ul>

            <!-- Phase de classement -->
            <div class="mt-10 flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-8">
              <h3 class="heading-3">Phase de classement</h3>
              <span class="text-sm text-zinc-500">9 matchs</span>
            </div>
            <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div v-for="round in rounds" :key="round.name" class="rounded-md border border-zinc-200 bg-zinc-50 p-4">
                <p class="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">{{ round.name }}</p>
                <ol class="mt-3 space-y-2">
                  <li v-for="match in round.matches" :key="match.number" class="flex items-center gap-3 rounded border border-zinc-200 bg-white px-3 py-2">
                    <span class="w-5 font-display text-xs font-semibold text-zinc-400">{{ String(match.number).padStart(2, '0') }}</span>
                    <span class="flex flex-1 items-center justify-center gap-2 font-display font-semibold text-zinc-950">
                      <span class="team">{{ match.home }}</span>
                      <span class="text-xs text-zinc-400">vs</span>
                      <span class="team">{{ match.away }}</span>
                    </span>
                  </li>
                </ol>
              </div>
            </div>

            <!-- Phases finales -->
            <div class="mt-10 flex items-baseline justify-between gap-4 border-t border-zinc-200 pt-8">
              <h3 class="heading-3">Phases finales</h3>
              <span class="text-sm text-zinc-500">4 matchs</span>
            </div>
            <div class="mt-5 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <!-- Demi-finales -->
              <div class="space-y-3">
                <div v-for="semi in semiFinals" :key="semi.number" class="rounded-md border border-zinc-200 p-4">
                  <p class="text-xs text-zinc-500">{{ String(semi.number).padStart(2, '0') }} · {{ semi.name }}</p>
                  <p class="mt-1 font-display font-semibold text-zinc-950">{{ semi.matchup }}</p>
                </div>
              </div>

              <UiIcon name="arrow-right" class="mx-auto hidden text-zinc-400 sm:block" />

              <!-- Finale et petite finale -->
              <div class="space-y-3">
                <div class="rounded-md bg-gradient-to-r from-brand-blue to-brand-violet p-px">
                  <div class="rounded-[5px] bg-white p-4">
                    <p class="flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                      <UiIcon name="trophy" size="sm" />
                      13 · Finale
                    </p>
                    <p class="mt-1 font-display font-semibold text-zinc-950">Gagnant DF1 vs Gagnant DF2</p>
                  </div>
                </div>
                <div class="rounded-md border border-zinc-200 p-4">
                  <p class="text-xs text-zinc-500">12 · Petite finale</p>
                  <p class="mt-1 font-display font-semibold text-zinc-950">Perdant DF1 vs Perdant DF2</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Sidebar -->
        <aside class="lg:col-span-1">
          <div class="panel lg:sticky lg:top-24">
            <h3 class="heading-3">Informations pratiques</h3>

            <dl class="mt-6 space-y-5 text-sm">
              <div v-for="info in practicalInfo" :key="info.label" class="flex gap-3">
                <UiIcon :name="info.icon" class="mt-0.5 shrink-0 text-zinc-500" />
                <div>
                  <dt class="font-medium text-zinc-950">{{ info.label }}</dt>
                  <dd class="text-zinc-600">{{ info.value }}</dd>
                </div>
              </div>
            </dl>

            <button type="button" class="btn-primary mt-8 w-full" @click="openModal">Participer</button>

            <div class="mt-8 border-t border-zinc-200 pt-6">
              <h4 class="text-sm font-medium text-zinc-950">Questions ?</h4>
              <a href="mailto:contact@crosskultur.fr" class="mt-2 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-950">
                <UiIcon name="mail" size="sm" />
                contact@crosskultur.fr
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- Modal d'inscription -->
    <div
      v-if="showRegistrationModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
      @click.self="closeModal"
      @keydown.esc="closeModal"
    >
      <div class="card max-h-[90vh] w-full max-w-lg overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="registration-title">
        <div class="flex items-start justify-between gap-4 border-b border-zinc-200 p-6">
          <div>
            <p class="eyebrow">Winter Cup IRL</p>
            <h2 id="registration-title" class="heading-2 mt-2 !text-2xl">Participer au tournoi</h2>
          </div>
          <button type="button" class="rounded-md p-1.5 text-zinc-600 hover:text-zinc-950" aria-label="Fermer" @click="closeModal">
            <UiIcon name="close" />
          </button>
        </div>

        <!-- Confirmation -->
        <div v-if="isRegistered" class="p-6">
          <div class="alert-success">
            <p class="flex items-center gap-2 font-medium">
              <UiIcon name="check" size="sm" />
              Inscription envoyée
            </p>
            <p class="mt-1.5 text-emerald-700">
              Vous allez recevoir un email de confirmation. Nous examinons les inscriptions sous 72 heures.
            </p>
          </div>
          <button type="button" class="btn-secondary mt-6 w-full" @click="closeModal">Fermer</button>
        </div>

        <!-- Formulaire -->
        <form v-else class="space-y-5 p-6" @submit.prevent="submitForm">
          <div>
            <label for="wc-username" class="form-label">Nom d'utilisateur *</label>
            <input id="wc-username" v-model="form.username" type="text" required class="form-input">
          </div>

          <div>
            <label for="wc-network" class="form-label">Réseau social principal *</label>
            <select id="wc-network" v-model="form.socialNetwork" required class="form-input">
              <option value="">Sélectionner...</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube</option>
              <option value="instagram">Instagram</option>
              <option value="twitch">Twitch</option>
              <option value="twitter">Twitter/X</option>
              <option value="other">Autre</option>
            </select>
          </div>

          <div>
            <label for="wc-handle" class="form-label">Lien du profil ou nom d'utilisateur *</label>
            <input id="wc-handle" v-model="form.socialHandle" type="text" required placeholder="@username ou lien complet" class="form-input">
          </div>

          <div>
            <label for="wc-email" class="form-label">Email *</label>
            <input id="wc-email" v-model="form.email" type="email" required class="form-input">
          </div>

          <p v-if="errorMessage" class="alert-error" role="alert">{{ errorMessage }}</p>

          <button type="submit" :disabled="isSubmitting" class="btn-primary w-full">
            {{ isSubmitting ? 'Inscription en cours...' : "S'inscrire" }}
          </button>

          <p class="text-center text-xs text-zinc-500">
            Vous préférez regarder ?
            <NuxtLink to="/billetterie/winter-cup-2027" class="text-zinc-700 underline-offset-2 hover:underline" @click="closeModal">
              Billetterie spectateurs
            </NuxtLink>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Identifiant des inscriptions 2027 (séparé de 2025 pour ne pas bloquer les anciens inscrits)
const REGISTRATION_SLUG = 'winter-cup-2027'

const program = [
  { time: '12h00', title: 'Ouverture des portes', lines: ['Accueil des participants et du public'] },
  { time: '13h00', title: "Début officiel de l'événement", lines: ['Phase de classement : 9 matchs, 3 par équipe'] },
  { time: 'Ensuite', title: 'Phases finales', lines: ['Demi-finales, petite finale et finale'] },
  { time: '19h30', title: 'Fermeture des portes', lines: [] }
]

// Format du tournoi
const keyFigures = [
  { value: 6, label: 'équipes' },
  { value: 3, label: 'matchs par équipe' },
  { value: 4, label: 'qualifiés en demi' },
  { value: 13, label: 'matchs au total' }
]

const formatRules = [
  '6 équipes (A, B, C, D, E, F) dans un classement unique : chaque équipe joue 3 matchs.',
  'Les 4 premiers sont qualifiés pour les demi-finales.',
  'Les équipes classées 5e et 6e sont éliminées.'
]

const rounds = [
  { name: 'Journée 1', matches: [{ number: 1, home: 'A', away: 'B' }, { number: 2, home: 'C', away: 'D' }, { number: 3, home: 'E', away: 'F' }] },
  { name: 'Journée 2', matches: [{ number: 4, home: 'A', away: 'C' }, { number: 5, home: 'B', away: 'E' }, { number: 6, home: 'D', away: 'F' }] },
  { name: 'Journée 3', matches: [{ number: 7, home: 'A', away: 'D' }, { number: 8, home: 'B', away: 'F' }, { number: 9, home: 'C', away: 'E' }] }
]

const semiFinals = [
  { number: 10, name: 'Demi-finale 1', matchup: '1er vs 4e' },
  { number: 11, name: 'Demi-finale 2', matchup: '2e vs 3e' }
]

const practicalInfo = [
  { icon: 'calendar', label: 'Date', value: 'Samedi 30 janvier 2027' },
  { icon: 'clock', label: 'Horaires', value: 'Portes 12h – 19h30 · début officiel à 13h' },
  { icon: 'pin', label: 'Lieu', value: 'Le Prisme' },
  { icon: 'info', label: 'Niveau requis', value: 'Expérience minimum en basket-ball requise' },
  { icon: 'user', label: 'Âge', value: '16 ans minimum' },
  { icon: 'users', label: 'Format équipes', value: '10 joueurs par équipe (5 vs 5)' }
]

const emptyForm = () => ({
  username: '',
  socialNetwork: '',
  socialHandle: '',
  email: ''
})

const showRegistrationModal = ref(false)
const isSubmitting = ref(false)
const isRegistered = ref(false)
const errorMessage = ref('')
const form = ref(emptyForm())

const openModal = () => {
  showRegistrationModal.value = true
}

const closeModal = () => {
  showRegistrationModal.value = false
  isRegistered.value = false
  errorMessage.value = ''
  form.value = emptyForm()
}

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    const response = await $fetch('/api/winter-cup/register', {
      method: 'POST',
      body: {
        type: 'participant',
        eventSlug: REGISTRATION_SLUG,
        ...form.value
      }
    })

    if (response.success) {
      isRegistered.value = true
    }
  } catch (error) {
    console.error('Erreur inscription:', error)
    errorMessage.value = error.data?.statusMessage || "Erreur lors de l'inscription. Veuillez réessayer."
  } finally {
    isSubmitting.value = false
  }
}

useSeoMeta({
  title: 'Winter Cup IRL - Cross Kultur',
  ogTitle: 'Winter Cup IRL - Cross Kultur',
  description: 'Participez à la Winter Cup IRL le samedi 30 janvier ! Tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk.',
  ogDescription: 'Participez à la Winter Cup IRL le samedi 30 janvier ! Tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk.',
})
</script>

<style scoped>
.team {
  @apply inline-flex h-7 w-7 items-center justify-center rounded border border-zinc-300 bg-white text-sm;
}
</style>
