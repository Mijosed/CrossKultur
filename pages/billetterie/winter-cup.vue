<template>
  <div>
    <EventHero
      title="Winter Cup 2025"
      lead="Tournoi de basket-ball inspiré de mangas tels que Kuroko no Basket et Slam Dunk."
      image="/winter_cup.png"
      status="past"
      :meta="[
        { icon: 'calendar', label: 'Dimanche 2 novembre 2025' },
        { icon: 'pin', label: 'Le Prisme' }
      ]"
      back-to="/billetterie"
      back-label="Retour à la billetterie"
    />

    <section class="section !pt-12">
      <div class="container-page max-w-2xl">
        <div class="panel text-center">
          <h2 class="heading-2">Billetterie fermée</h2>
          <p class="lead mt-3">
            La Winter Cup 2025 s'est déroulée le 2 novembre 2025. Merci à tous les spectateurs !
          </p>
          <NuxtLink to="/billetterie/winter-cup-2027" class="btn-primary mt-6">
            Billetterie Winter Cup 2027
            <UiIcon name="arrow-right" size="sm" />
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Winter Cup 2025 - Billetterie Cross Kultur',
  description: 'La billetterie de la Winter Cup 2025 est fermée. Découvrez la Winter Cup 2027.'
})
</script>
