<template>
  <div>
    <EventHero
      title="Winter Cup 2025"
      lead="Tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk. Des matchs intenses avec une ambiance de compétition authentique."
      image="/winter_cup.png"
      status="past"
      :meta="[
        { icon: 'calendar', label: 'Dimanche 2 novembre 2025' },
        { icon: 'pin', label: 'Le Prisme' },
        { icon: 'clock', label: '14h – 19h' }
      ]"
    >
      <template #actions>
        <NuxtLink to="/evenements/winter-cup-2027" class="btn-primary">
          Découvrir la Winter Cup 2027
          <UiIcon name="arrow-right" size="sm" />
        </NuxtLink>
      </template>
    </EventHero>

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-8 lg:col-span-2">
          <section class="panel">
            <h2 class="heading-2">À propos de l'événement</h2>
            <div class="prose-light mt-6">
              <p>
                La première Winter Cup a fait vibrer Le Prisme ! Inspiré des univers légendaires de Kuroko no
                Basket et Slam Dunk, ce tournoi a plongé les participants dans l'atmosphère électrisante des
                gymnases japonais.
              </p>
              <p>
                Les équipes ont rivalisé de stratégies dignes des plus grands mangas de sport et ont vécu
                l'intensité des matchs décisifs où chaque panier comptait. L'esprit d'équipe et la persévérance
                ont fait la différence.
              </p>
              <p>
                Joueurs expérimentés comme débutants passionnés ont partagé une expérience unique où le sport
                rencontre l'univers manga, dans une ambiance conviviale et compétitive.
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Déroulé de la journée</h2>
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
        </div>

        <aside class="space-y-6 lg:col-span-1">
          <div class="panel">
            <h3 class="heading-3">En bref</h3>
            <dl class="mt-5 divide-y divide-zinc-200 text-sm">
              <div v-for="stat in stats" :key="stat.label" class="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <dt class="text-zinc-600">{{ stat.label }}</dt>
                <dd class="font-medium text-zinc-950">{{ stat.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="panel">
            <h3 class="heading-3">Prochaine édition</h3>
            <NuxtLink to="/evenements/winter-cup-2027" class="mt-5 block rounded-md border border-zinc-200 p-4 transition-colors hover:border-zinc-400">
              <p class="text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">30 janvier 2027</p>
              <h4 class="mt-1 font-medium text-zinc-950">Winter Cup 2027</h4>
              <p class="mt-0.5 text-sm text-zinc-600">Le tournoi revient pour une nouvelle édition.</p>
            </NuxtLink>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
const program = [
  { time: '14h00 – 14h30', title: 'Ouverture', lines: ["Accueil des participants et cérémonie d'ouverture"] },
  {
    time: '14h30 – 17h30',
    title: 'Tournoi',
    lines: ['Matchs de poules et phases éliminatoires', 'Animations : concours de tirs et épreuves de vitesse']
  },
  { time: '17h30 – 19h00', title: 'Finale & clôture', lines: ['Match final, remise des prix et cérémonie de clôture'] }
]

const stats = [
  { label: 'Date', value: '2 novembre 2025' },
  { label: 'Lieu', value: 'Le Prisme' },
  { label: 'Participants', value: '60' },
  { label: 'Format', value: '5 vs 5' }
]

useSeoMeta({
  title: 'Winter Cup 2025 - Cross Kultur',
  ogTitle: 'Winter Cup 2025 - Cross Kultur',
  description: 'Retour sur la Winter Cup 2025, tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk, le 2 novembre 2025 au Prisme.',
  ogDescription: 'Retour sur la Winter Cup 2025, tournoi de basket-ball inspiré de Kuroko no Basket et Slam Dunk, le 2 novembre 2025 au Prisme.',
})
</script>
