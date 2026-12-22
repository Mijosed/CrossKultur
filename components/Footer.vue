<template>
  <footer class="border-t border-zinc-200 bg-zinc-50 text-zinc-600">
    <div class="container-page grid grid-cols-1 gap-10 py-14 md:grid-cols-4">
      <div class="md:col-span-2">
        <div class="flex items-center gap-3">
          <img src="/logo-mark-dark.png" alt="" class="h-7 w-auto">
          <span class="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-zinc-950">Cross Kultur</span>
        </div>
        <p class="mt-4 max-w-sm text-sm leading-relaxed">
          Association qui organise des événements inspirés de la pop culture, transposés dans la réalité.
        </p>
      </div>

      <div>
        <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Navigation</h3>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li><NuxtLink to="/" class="footer-link">Accueil</NuxtLink></li>
          <li><NuxtLink to="/evenements" class="footer-link">Événements</NuxtLink></li>
          <li><NuxtLink to="/roadmap" class="footer-link">Roadmap</NuxtLink></li>
          <li><NuxtLink to="/billetterie" class="footer-link">Billetterie</NuxtLink></li>
          <li><NuxtLink to="/contact" class="footer-link">Contact</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Réseaux sociaux</h3>
        <ul class="mt-4 space-y-2.5 text-sm">
          <li>
            <a href="https://www.instagram.com/crosskultur.fr/" target="_blank" rel="noopener noreferrer" class="footer-link inline-flex items-center gap-2">
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.5 2h9a5.5 5.5 0 0 1 5.5 5.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
              </svg>
              Instagram
            </a>
          </li>
          <li>
            <a href="https://www.tiktok.com/@crosskultur" target="_blank" rel="noopener noreferrer" class="footer-link inline-flex items-center gap-2">
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
              TikTok
            </a>
          </li>
          <li>
            <a href="mailto:contact@crosskultur.fr" class="footer-link inline-flex items-center gap-2">
              <UiIcon name="mail" size="sm" />
              contact@crosskultur.fr
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-zinc-200">
      <div class="container-page flex flex-col gap-2 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {{ year }} Cross Kultur. Tous droits réservés.</p>
        <p>Site par <a href="https://www.kimdev.fr" class="text-zinc-700 hover:text-zinc-950">KIMDEV</a></p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer-link {
  @apply text-zinc-600 transition-colors hover:text-zinc-950;
}
</style>
