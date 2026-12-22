<template>
  <div>
    <EventHero
      title="FFI Edition n°1 All-Stars"
      lead="Match All-Stars réunissant les meilleurs joueurs de la première édition FFI. Une rencontre exceptionnelle !"
      image="/all_stars.jpg"
      status="past"
      :meta="[
        { icon: 'calendar', label: '25 août 2025' },
        { icon: 'pin', label: 'Centre sportif Didot, Île-de-France' },
        { icon: 'clock', label: 'Après-midi' }
      ]"
    />

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-8 lg:col-span-2">
          <section class="panel">
            <h2 class="heading-2">À propos du match All-Stars</h2>
            <div class="prose-light mt-6">
              <p>
                Suite au succès retentissant de la première édition FFI, nous avons organisé un match
                All-Stars exceptionnel réunissant les joueurs les plus talentueux du tournoi. Une rencontre
                unique où les meilleures techniques se sont affrontées dans un spectacle pur !
              </p>
              <p>
                Deux équipes d'élite composées des stars de chaque formation ont livré un match d'anthologie,
                avec des moments de pure magie footballistique. L'intensité était à son comble et chaque
                action était applaudie par un public en délire.
              </p>
              <p>
                Ce match a confirmé le niveau exceptionnel de nos participants et a posé les bases pour les
                futures éditions. Un moment d'émotion pure qui restera gravé dans nos mémoires !
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Composition des équipes</h2>
            <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div v-for="team in teams" :key="team.name" class="rounded-md border border-zinc-200 p-5">
                <h3 class="font-display text-lg font-semibold text-zinc-950">{{ team.name }}</h3>
                <dl class="mt-4 space-y-2 text-sm">
                  <div v-for="line in team.lines" :key="line.role">
                    <dt class="inline text-zinc-500">{{ line.role }} :</dt>
                    <dd class="inline text-zinc-700"> {{ line.players }}</dd>
                  </div>
                </dl>
                <p class="mt-4 border-t border-zinc-200 pt-3 text-sm text-zinc-600">
                  Technique signature : <span class="font-medium text-zinc-950">{{ team.signature }}</span>
                </p>
              </div>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Résumé du match</h2>
            <div class="mt-6 rounded-md border border-zinc-200 p-5">
              <p class="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">Résultat final</p>
              <p class="mt-1 font-display text-2xl font-semibold text-zinc-950">Ronins 8 – 7 Samurais</p>
              <p class="mt-2 text-sm text-zinc-600">
                Un match spectaculaire qui s'est décidé dans les dernières minutes avec un retournement de situation épique !
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Temps forts du match</h2>
            <ol class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              <li v-for="(moment, index) in moments" :key="moment" class="flex aspect-[4/3] flex-col justify-between rounded-md border border-zinc-200 bg-zinc-50 p-4">
                <span class="font-display text-sm font-semibold text-zinc-300">0{{ index + 1 }}</span>
                <span class="font-medium text-zinc-950">{{ moment }}</span>
              </li>
            </ol>
          </section>
        </div>

        <aside class="space-y-6 lg:col-span-1">
          <div class="panel">
            <h3 class="heading-3">Informations match</h3>
            <dl class="mt-5 divide-y divide-zinc-200 text-sm">
              <div class="flex items-center justify-between py-3 first:pt-0">
                <dt class="text-zinc-600">Score final</dt>
                <dd class="font-display text-lg font-semibold text-zinc-950">8 – 7</dd>
              </div>
              <div class="flex items-center justify-between py-3">
                <dt class="text-zinc-600">Spectateurs</dt>
                <dd class="font-display text-lg font-semibold text-zinc-950">100</dd>
              </div>
              <div class="flex items-center justify-between py-3 last:pb-0">
                <dt class="text-zinc-600">Note du public</dt>
                <dd class="font-display text-lg font-semibold text-zinc-950">5.0 / 5</dd>
              </div>
            </dl>
          </div>

          <div class="panel">
            <h3 class="heading-3">Joueur du match</h3>
            <div class="mt-5 flex items-center gap-4">
              <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-violet p-px">
                <span class="flex h-full w-full items-center justify-center rounded-full bg-white font-display font-semibold text-zinc-950">R</span>
              </div>
              <div>
                <p class="font-medium text-zinc-950">RBH</p>
                <p class="text-sm text-zinc-600">Osaka Ronins · Gardien de but</p>
              </div>
            </div>
            <p class="mt-4 text-sm text-zinc-600">Muraille impénétrable, a empêché plusieurs tirs au but.</p>
          </div>

          <div class="panel">
            <h3 class="heading-3">Prochain événement</h3>
            <div class="mt-5 space-y-3">
              <NuxtLink v-for="next in nextEvents" :key="next.to" :to="next.to" class="block rounded-md border border-zinc-200 p-4 transition-colors hover:border-zinc-400">
                <p class="text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">{{ next.date }}</p>
                <h4 class="mt-1 font-medium text-zinc-950">{{ next.title }}</h4>
                <p class="mt-0.5 text-sm text-zinc-600">{{ next.text }}</p>
              </NuxtLink>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
const teams = [
  {
    name: 'Osaka Ronins',
    lines: [
      { role: 'Capitaine', players: 'Endou (Raimon) - Gardien' },
      { role: 'Défense', players: 'Kazemaru (Raimon), Kabeyama (Raimon)' },
      { role: 'Milieu', players: 'Kidou (Zeus), Fudou (Chaos)' },
      { role: 'Attaque', players: 'Gouenji (Raimon), Someoka (Royal Academy)' }
    ],
    signature: 'Fire Tornado'
  },
  {
    name: 'Tokyo Samurais',
    lines: [
      { role: 'Capitaine', players: 'Aphrodi (Zeus) - Ailier' },
      { role: 'Défense', players: 'Tsunami (Osaka), Tachimukai (Raimon)' },
      { role: 'Milieu', players: 'Hiroto (Neo Japan), Midorikawa (Gemini Storm)' },
      { role: 'Attaque', players: 'Ichinose (Unicorn), Domon (Wild)' }
    ],
    signature: 'Lightning Spear'
  }
]

const moments = [
  "Fire Tornado d'ouverture",
  'God Knows spectaculaire',
  'Duel de gardiens',
  'Remontada épique',
  'But contre son camp',
  'Célébration finale'
]

const nextEvents = [
  { to: '/evenements/winter-cup-2027', title: 'Winter Cup 2027', text: 'Tournoi de basket inspiré de Kuroko no Basket', date: '30 janvier 2027' }
]

useSeoMeta({
  title: 'FFI Edition n°1 All-Stars - Cross Kultur',
  ogTitle: 'FFI Edition n°1 All-Stars - Cross Kultur',
  description: "Revivez le match All-Stars épique de la première édition FFI. Les meilleurs joueurs s'affrontent dans un spectacle inoubliable !",
  ogDescription: "Revivez le match All-Stars épique de la première édition FFI. Les meilleurs joueurs s'affrontent dans un spectacle inoubliable !",
})
</script>
