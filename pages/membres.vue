<template>
  <div>
    <PageHeader
      eyebrow="L'équipe"
      title="Membres de l'association"
      lead="L'équipe passionnée qui fait vivre Cross Kultur. Chaque membre apporte ses compétences pour créer des expériences extraordinaires."
    />

    <section class="section !pt-12">
      <div class="container-page">
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="member in filteredMembers"
            :key="member.id"
            type="button"
            class="card group flex flex-col p-6 text-left transition-colors hover:border-zinc-400"
            @click="selectMember(member)"
          >
            <div class="flex items-center gap-4">
              <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-violet p-px">
                <span class="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-lg font-semibold text-zinc-950">
                  {{ member.initials }}
                </span>
              </div>
              <div>
                <h3 class="heading-3">{{ member.name }}</h3>
                <p class="text-sm text-brand-blue">{{ member.position }}</p>
              </div>
            </div>

            <p class="mt-5 text-sm leading-relaxed text-zinc-600">{{ member.shortDescription }}</p>

            <span class="link-arrow mt-6">
              En savoir plus
              <UiIcon name="arrow-right" size="sm" class="transition-transform group-hover:translate-x-0.5" />
            </span>
          </button>
        </div>

        <!-- Rejoindre l'équipe -->
        <div class="card mt-16 flex flex-col items-start gap-6 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-2xl">
            <p class="eyebrow mb-3">Recrutement</p>
            <h2 class="heading-2">Rejoignez notre équipe</h2>
            <p class="lead mt-3">
              Vous partagez notre passion pour les mangas ? Nous recherchons de nouveaux talents :
              organisation, communication, technique, logistique et bien plus encore.
            </p>
          </div>
          <NuxtLink to="/contact" class="btn-solid shrink-0">
            Postuler
            <UiIcon name="arrow-right" size="sm" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Détail du membre -->
    <div
      v-if="selectedMember"
      class="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
      @click="closeModal"
    >
      <div class="card max-h-[85vh] w-full max-w-xl overflow-y-auto" role="dialog" aria-modal="true" @click.stop>
        <div class="flex items-start justify-between gap-4 border-b border-zinc-200 p-6">
          <div class="flex items-center gap-4">
            <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-violet p-px">
              <span class="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-lg font-semibold text-zinc-950">
                {{ selectedMember.initials }}
              </span>
            </div>
            <div>
              <h3 class="heading-2 !text-2xl">{{ selectedMember.name }}</h3>
              <p class="text-sm text-brand-blue">{{ selectedMember.position }}</p>
            </div>
          </div>
          <button type="button" class="rounded-md p-1.5 text-zinc-600 hover:text-zinc-950" aria-label="Fermer" @click="closeModal">
            <UiIcon name="close" />
          </button>
        </div>

        <dl class="space-y-6 p-6 text-sm">
          <div>
            <dt class="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">À propos</dt>
            <dd class="leading-relaxed text-zinc-700">{{ selectedMember.fullDescription }}</dd>
          </div>
          <div v-if="selectedMember.skills.length">
            <dt class="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">Compétences</dt>
            <dd class="flex flex-wrap gap-1.5">
              <span v-for="skill in selectedMember.skills" :key="skill" class="rounded border border-zinc-200 px-2 py-0.5 text-xs text-zinc-700">
                {{ skill }}
              </span>
            </dd>
          </div>
          <div>
            <dt class="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">Contribution</dt>
            <dd class="leading-relaxed text-zinc-700">{{ selectedMember.contribution }}</dd>
          </div>
          <div v-if="selectedMember.favoriteAnime">
            <dt class="mb-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">Anime / manga favoris</dt>
            <dd class="leading-relaxed text-zinc-700">{{ selectedMember.favoriteAnime }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

useSeoMeta({
  title: 'Membres - Cross Kultur',
  ogTitle: 'Membres - Cross Kultur',
  description: "Découvrez l'équipe passionnée de Cross Kultur. Nos membres et leurs rôles dans l'association.",
  ogDescription: "Découvrez l'équipe passionnée de Cross Kultur. Nos membres et leurs rôles dans l'association.",
})

const activeRoleFilter = ref('all')
const selectedMember = ref(null)

const members = ref([
  {
    id: 1,
    name: "Kimiaa",
    position: "Président",
    role: "bureau",
    initials: "K",
    shortDescription: "Passionnée de mangas depuis l'enfance, il a créé Cross Kultur pour partager sa passion.",
    fullDescription: "Kimiaa a fondé Cross Kultur en 2025 avec la vision de créer un pont entre l'univers des mangas et la réalité. Diplômée en événementiel, elle apporte son expertise pour créer des expériences uniques et mémorables.",
    skills: [],
    contribution: "Vision stratégique, coordination générale des événements, relations partenaires",
    favoriteAnime: "Fullmetal Alchemist, One Piece, Studio Ghibli",
    isFounder: true
  },
  {
    id: 2,
    name: "Watch",
    position: "Vice-Président",
    initials: "W",
    shortDescription: "Expert en logistique et organisation, il s'assure que chaque événement se déroule parfaitement.",
    fullDescription: "Watch est le pilier logistique de Cross Kultur. Avec son expérience en gestion d'événements et sa passion pour les détails, il transforme les idées créatives en réalité concrète.",
    skills: [],
    contribution: "Planification logistique, gestion des budgets, coordination des équipes terrain",
    favoriteAnime: "Attack on Titan, Death Note, Jujutsu Kaisen",
    isFounder: true
  },
])

const filteredMembers = computed(() => {
  if (activeRoleFilter.value === 'all') return members.value
  return members.value.filter(member => member.role === activeRoleFilter.value)
})

const selectMember = (member) => {
  selectedMember.value = member
}

const closeModal = () => {
  selectedMember.value = null
}
</script>
