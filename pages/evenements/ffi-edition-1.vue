<template>
  <div>
    <EventHero
      title="FFI Edition n°1"
      lead="Première édition de notre tournoi Football Frontier International, inspiré d'Inazuma Eleven. Les équipes s'affrontent dans des matchs palpitants !"
      image="/ffi1.jpg"
      status="past"
      :meta="[
        { icon: 'calendar', label: '19 juillet 2025' },
        { icon: 'pin', label: 'Centre sportif Didot, Île-de-France' },
        { icon: 'clock', label: 'Journée complète' }
      ]"
    />

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div class="space-y-8 lg:col-span-2">
          <section class="panel">
            <h2 class="heading-2">À propos de l'événement</h2>
            <div class="prose-light mt-6">
              <p>
                La première édition du Football Frontier International a été un succès retentissant !
                Inspiré de l'univers d'Inazuma Eleven, cet événement a réuni 44 joueurs passionnés dans
                une ambiance unique mêlant sport et manga.
              </p>
              <p>
                Les équipes se sont affrontées avec des stratégies élaborées et un fair-play exemplaire.
                Chaque match était une véritable aventure où l'esprit d'équipe et la créativité étaient récompensés.
              </p>
              <p>
                Cette première édition a posé les bases de ce qui est devenu l'un de nos événements phares.
                L'enthousiasme des participants et la qualité des matchs nous ont motivés à organiser de
                nouvelles éditions toujours plus spectaculaires !
              </p>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Résultats du tournoi</h2>
            <ol class="mt-6 divide-y divide-zinc-200">
              <li v-for="(result, index) in results" :key="result.team" class="flex gap-5 py-5 first:pt-0 last:pb-0">
                <span class="font-display text-2xl font-semibold text-zinc-300">0{{ index + 1 }}</span>
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">{{ result.rank }}</p>
                  <h3 class="mt-1 font-display text-lg font-semibold text-zinc-950">{{ result.team }}</h3>
                  <p class="mt-1 text-sm text-zinc-600">{{ result.text }}</p>
                </div>
              </li>
            </ol>
          </section>

          <section class="panel">
            <h2 class="heading-2">Moments forts</h2>
            <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div v-for="moment in highlights" :key="moment.title" class="rounded-md border border-zinc-200 p-5">
                <h3 class="font-medium text-zinc-950">{{ moment.title }}</h3>
                <p class="mt-1.5 text-sm text-zinc-600">{{ moment.text }}</p>
              </div>
            </div>
          </section>

          <section class="panel">
            <h2 class="heading-2">Galerie photos</h2>
            <div class="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
              <figure v-for="photo in gallery" :key="photo.caption" class="group relative aspect-square overflow-hidden rounded-md bg-zinc-100">
                <img :src="photo.src" :alt="photo.caption" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]">
                <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs font-medium text-white">
                  {{ photo.caption }}
                </figcaption>
              </figure>
            </div>
          </section>
        </div>

        <aside class="space-y-6 lg:col-span-1">
          <div class="panel">
            <h3 class="heading-3">Statistiques</h3>
            <dl class="mt-5 divide-y divide-zinc-200 text-sm">
              <div v-for="stat in stats" :key="stat.label" class="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <dt class="text-zinc-600">{{ stat.label }}</dt>
                <dd class="font-display text-lg font-semibold text-zinc-950">{{ stat.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="panel">
            <h3 class="heading-3">Témoignages</h3>
            <div class="mt-5 space-y-5">
              <blockquote v-for="quote in testimonials" :key="quote.author" class="border-l-2 border-brand-violet pl-4">
                <p class="text-sm italic text-zinc-700">« {{ quote.text }} »</p>
                <footer class="mt-1.5 text-xs text-zinc-500">{{ quote.author }}</footer>
              </blockquote>
            </div>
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
const results = [
  { rank: 'Champion', team: 'Tokyo Cheetah', text: "Une équipe exceptionnelle qui a su allier technique et esprit d'équipe pour remporter la première édition." },
  { rank: 'Vice-champion', team: 'Bando Spiders', text: 'Une performance remarquable avec des techniques impressionnantes tout au long du tournoi.' },
  { rank: 'Troisième', team: 'Fukuoka Eagles', text: 'Un jeu collectif exemplaire et des moments de pure magie footballistique.' }
]

const highlights = [
  { title: 'Action la plus spectaculaire', text: "Le « Tir de l'Empereur » exécuté en finale, un moment inoubliable !" },
  { title: 'Meilleur gardien', text: 'Des arrêts impossibles qui ont marqué les esprits.' },
  { title: 'Prix du fair-play', text: "L'esprit sportif et l'entraide entre toutes les équipes." },
  { title: 'Moment le plus mémorable', text: 'La photo de groupe finale avec tous les participants radieux.' }
]

const gallery = [
  { src: '/ffi.png', caption: "Match d'ouverture" },
  { src: '/ffi.png', caption: 'Moments forts' },
  { src: '/ffi_japon.png', caption: 'Célébrations' },
  { src: '/ffi.png', caption: 'Finale épique' },
  { src: '/ffi.png', caption: 'Remise des prix' },
  { src: '/ffi_japon.png', caption: 'Photo de groupe' }
]

const stats = [
  { label: 'Participants', value: 44 },
  { label: 'Équipes', value: 8 },
  { label: 'Matchs joués', value: 15 },
  { label: 'Buts marqués', value: 127 },
  { label: 'Moments forts', value: 42 }
]

const testimonials = [
  { text: "Une expérience incroyable ! J'ai vraiment eu l'impression d'être dans Inazuma Eleven.", author: 'Alex, Équipe Raimon' },
  { text: "L'organisation était parfaite, l'ambiance extraordinaire. Vivement la prochaine édition !", author: 'Maria, Équipe Zeus' }
]

const nextEvents = [
  { to: '/evenements/winter-cup-2027', title: 'Winter Cup 2027', text: 'Tournoi de basket inspiré de Kuroko no Basket', date: '30 janvier 2027' }
]

useSeoMeta({
  title: 'FFI Edition n°1 - Cross Kultur',
  ogTitle: 'FFI Edition n°1 - Cross Kultur',
  description: "Revivez la première édition du Football Frontier International de Cross Kultur. Tournoi de football inspiré d'Inazuma Eleven.",
  ogDescription: "Revivez la première édition du Football Frontier International de Cross Kultur. Tournoi de football inspiré d'Inazuma Eleven.",
})
</script>
