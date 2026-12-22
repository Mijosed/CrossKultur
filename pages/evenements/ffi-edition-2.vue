<template>
  <div>
    <EventHero
      title="FFI Edition n°2"
      lead="Deuxième édition du Football Frontier International, avec encore plus d'équipes et des défis inédits."
      image="/ffi2.JPG"
      status="past"
      :meta="[
        { icon: 'calendar', label: '25 mai 2026' },
        { icon: 'pin', label: 'Centre sportif Didot, Île-de-France' },
        { icon: 'clock', label: 'Après-midi' }
      ]"
    />

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-8 lg:col-span-2">
          <section class="panel">
            <h2 class="heading-2">À propos de la deuxième édition</h2>
            <div class="prose-light mt-6">
              <p>
                Suite au succès de la première édition FFI, nous sommes revenus avec un tournoi encore plus
                ambitieux. Forts de l'expérience acquise, nous avions repensé l'événement pour offrir une
                expérience encore plus immersive et spectaculaire.
              </p>
              <p>
                Cette deuxième édition a réuni 66 participants répartis en 12 équipes, soit 50% de joueurs en
                plus que la première fois, avec de nouvelles stratégies, de nouveaux défis et une organisation
                optimisée.
              </p>
              <p>
                Vétérans de la première édition comme nouveaux participants ont vécu des moments inoubliables
                dans l'univers d'Inazuma Eleven. Merci à toutes les équipes !
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Les nouveautés de cette édition</h2>
            <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div v-for="block in novelties" :key="block.title" class="rounded-md border border-zinc-200 p-5">
                <h3 class="font-medium text-zinc-950">{{ block.title }}</h3>
                <ul class="mt-3 space-y-1.5 text-sm text-zinc-600">
                  <li v-for="item in block.items" :key="item" class="flex items-center gap-2">
                    <span class="h-1 w-1 rounded-full bg-brand-blue"></span>
                    {{ item }}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Format du tournoi</h2>
            <ol class="mt-6 space-y-4">
              <li class="rounded-md border border-zinc-200 p-5">
                <p class="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">Phase 1</p>
                <h3 class="mt-1 font-display text-lg font-semibold text-zinc-950">Groupes de qualification</h3>
                <p class="mt-1.5 text-sm text-zinc-600">12 équipes réparties en 4 groupes de 3. Chaque équipe a affronté les autres de son groupe.</p>
                <div class="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
                  <div v-for="group in ['A', 'B', 'C', 'D']" :key="group" class="rounded border border-zinc-200 bg-zinc-50 py-2 text-center font-medium text-zinc-700">
                    Groupe {{ group }}
                  </div>
                </div>
              </li>
              <li class="rounded-md border border-zinc-200 p-5">
                <p class="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">Phase 2</p>
                <h3 class="mt-1 font-display text-lg font-semibold text-zinc-950">Éliminations directes</h3>
                <p class="mt-1.5 text-sm text-zinc-600">Les 8 meilleures équipes (2 par groupe) se sont affrontées en élimination directe.</p>
                <p class="mt-3 text-sm text-zinc-700">Quarts → Demi-finales → Finale · Match pour la 3e place</p>
              </li>
            </ol>
          </section>
        </div>

        <aside class="space-y-6 lg:col-span-1">
          <div class="panel">
            <h3 class="heading-3">En chiffres</h3>
            <dl class="mt-5 divide-y divide-zinc-200 text-sm">
              <div v-for="stat in stats" :key="stat.label" class="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <dt class="text-zinc-600">{{ stat.label }}</dt>
                <dd class="font-display text-lg font-semibold text-zinc-950">{{ stat.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="panel">
            <h3 class="heading-3">Prochain événement</h3>
            <NuxtLink to="/evenements/winter-cup-2027" class="mt-5 block rounded-md border border-zinc-200 p-4 transition-colors hover:border-zinc-400">
              <p class="text-xs font-medium uppercase tracking-[0.12em] text-brand-blue">30 janvier 2027</p>
              <h4 class="mt-1 font-medium text-zinc-950">Winter Cup 2027</h4>
              <p class="mt-0.5 text-sm text-zinc-600">Tournoi de basket inspiré de Kuroko no Basket</p>
            </NuxtLink>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
const novelties = [
  { title: 'Nouvelles techniques', items: ['Galaxy Storm', 'Cosmic Blaster', 'Time Paradox', 'Dimension Cannon'] },
  { title: 'Nouveau terrain', items: ['Terrain plus grand', 'Éclairage LED', 'Gradins pour spectateurs', 'Écran géant'] },
  { title: 'Mode compétition', items: ['Système de points élargi', 'Classements live', 'Replay des actions', 'Stats en temps réel'] },
  { title: 'Plus de prix', items: ['Trophée champion', 'Prix techniques spéciaux', 'Récompenses individuelles', 'Goodies exclusifs'] }
]

const stats = [
  { label: 'Participants', value: 66 },
  { label: 'Équipes', value: 12 },
  { label: 'Groupes', value: 4 }
]

useSeoMeta({
  title: 'FFI Edition n°2 - Cross Kultur',
  ogTitle: 'FFI Edition n°2 - Cross Kultur',
  description: "Retour sur la deuxième édition du Football Frontier International de Cross Kultur, le 25 mai 2026 : 66 joueurs, 12 équipes.",
  ogDescription: "Retour sur la deuxième édition du Football Frontier International de Cross Kultur, le 25 mai 2026 : 66 joueurs, 12 équipes.",
})
</script>
