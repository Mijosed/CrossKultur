<template>
  <div>
    <PageHeader
      eyebrow="Contact"
      title="Contactez-nous"
      lead="Une question, une suggestion, envie de rejoindre l'aventure ? Écrivez-nous, nous répondons à tous les messages."
    />

    <section class="section !pt-12">
      <div class="container-page grid grid-cols-1 gap-8 lg:grid-cols-5">
        <!-- Formulaire -->
        <div class="panel lg:col-span-3">
          <h2 class="heading-2 !text-2xl">Envoyez-nous un message</h2>

          <form class="mt-8 space-y-5" @submit.prevent="submitForm">
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label for="firstName" class="form-label">Prénom *</label>
                <input id="firstName" v-model="form.firstName" type="text" required class="form-input" placeholder="Votre prénom">
              </div>
              <div>
                <label for="lastName" class="form-label">Nom *</label>
                <input id="lastName" v-model="form.lastName" type="text" required class="form-input" placeholder="Votre nom">
              </div>
            </div>

            <div>
              <label for="email" class="form-label">Adresse email *</label>
              <input id="email" v-model="form.email" type="email" required class="form-input" placeholder="votre.email@exemple.com">
            </div>

            <div>
              <label for="phone" class="form-label">Téléphone <span class="text-zinc-500">(optionnel)</span></label>
              <input id="phone" v-model="form.phone" type="tel" class="form-input" placeholder="01 23 45 67 89">
            </div>

            <div>
              <label for="subject" class="form-label">Sujet *</label>
              <select id="subject" v-model="form.subject" required class="form-input">
                <option value="">Choisissez un sujet</option>
                <option value="inscription">Inscription à un événement</option>
                <option value="information">Demande d'information</option>
                <option value="partenariat">Proposition de partenariat</option>
                <option value="benevole">Devenir bénévole</option>
                <option value="suggestion">Suggestion d'événement</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label for="message" class="form-label">Message *</label>
              <textarea
                id="message"
                v-model="form.message"
                required
                rows="6"
                class="form-input resize-y"
                placeholder="Écrivez votre message ici..."
              ></textarea>
            </div>

            <button type="submit" :disabled="isSubmitting" class="btn-primary w-full">
              <svg v-if="isSubmitting" class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              {{ isSubmitting ? 'Envoi en cours...' : 'Envoyer le message' }}
            </button>
          </form>

          <div v-if="isSubmitted" class="alert-success mt-6" role="status">
            <p class="flex items-center gap-2 font-medium">
              <UiIcon name="check" size="sm" />
              Message envoyé avec succès
            </p>
            <p class="mt-1.5 text-emerald-700">
              Nous vous répondrons dans les plus brefs délais (généralement sous 24h). Un email de confirmation a été envoyé à votre adresse.
            </p>
          </div>

          <div v-if="errorMessage" class="alert-error mt-6" role="alert">
            <p class="flex items-center gap-2 font-medium">
              <UiIcon name="alert" size="sm" />
              Erreur d'envoi
            </p>
            <p class="mt-1.5 text-red-700">{{ errorMessage }}</p>
          </div>
        </div>

        <!-- Infos -->
        <aside class="space-y-6 lg:col-span-2">
          <div class="panel">
            <h2 class="heading-3">Coordonnées</h2>
            <a href="mailto:contact@crosskultur.fr" class="mt-5 flex items-start gap-3 text-sm group">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-zinc-200 text-brand-blue">
                <UiIcon name="mail" />
              </span>
              <span>
                <span class="block font-medium text-zinc-950 group-hover:text-brand-blue">contact@crosskultur.fr</span>
                <span class="text-zinc-500">Réponse sous 24h</span>
              </span>
            </a>
          </div>

          <div class="panel">
            <h2 class="heading-3">Suivez-nous</h2>
            <p class="mt-2 text-sm text-zinc-600">Restez connectés avec la communauté Cross Kultur.</p>
            <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a href="https://www.instagram.com/crosskultur.fr/" target="_blank" rel="noopener noreferrer" class="social-link">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.5 2h9a5.5 5.5 0 0 1 5.5 5.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
                <span>
                  <span class="block font-medium text-zinc-950">Instagram</span>
                  <span class="text-xs text-zinc-500">@crosskultur.fr</span>
                </span>
              </a>
              <a href="https://www.tiktok.com/@crosskultur" target="_blank" rel="noopener noreferrer" class="social-link">
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
                <span>
                  <span class="block font-medium text-zinc-950">TikTok</span>
                  <span class="text-xs text-zinc-500">@crosskultur</span>
                </span>
              </a>
            </div>
          </div>

          <div class="panel">
            <h2 class="heading-3">Questions fréquentes</h2>
            <dl class="mt-4 divide-y divide-zinc-200">
              <div v-for="item in faq" :key="item.q" class="py-4 first:pt-0 last:pb-0">
                <dt class="text-sm font-medium text-zinc-950">{{ item.q }}</dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-zinc-600">{{ item.a }}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

useSeoMeta({
  title: 'Contact - Cross Kultur',
  ogTitle: 'Contact - Cross Kultur',
  description: 'Contactez Cross Kultur pour toutes vos questions sur nos événements pop culture. Formulaire de contact et coordonnées.',
  ogDescription: 'Contactez Cross Kultur pour toutes vos questions sur nos événements pop culture. Formulaire de contact et coordonnées.',
})

const faq = [
  {
    q: 'Comment puis-je rejoindre Cross Kultur ?',
    a: 'Vous pouvez nous rejoindre en tant que membre actif, bénévole ou simplement participer à nos événements. Contactez-nous pour en savoir plus !'
  },
  {
    q: 'Faut-il être expert en pop culture pour participer ?',
    a: 'Pas du tout ! Nos événements sont ouverts à tous, débutants comme experts. La passion et la bonne humeur sont nos seuls prérequis.'
  },
  {
    q: 'Organisez-vous des événements sur mesure ?',
    a: 'Oui ! Nous proposons des événements personnalisés pour les écoles, entreprises et autres associations. Contactez-nous pour discuter de votre projet.'
  }
]

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  newsletter: false
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)
const errorMessage = ref('')

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: {
        firstName: form.value.firstName,
        lastName: form.value.lastName,
        email: form.value.email,
        phone: form.value.phone,
        subject: form.value.subject,
        message: form.value.message
      }
    })

    if (response.success) {
      form.value = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false
      }

      isSubmitted.value = true

      // Masquer le message de confirmation après 8 secondes
      setTimeout(() => {
        isSubmitted.value = false
      }, 8000)
    }
  } catch (error) {
    console.error("Erreur lors de l'envoi du formulaire:", error)
    errorMessage.value = error.data?.message || "Une erreur est survenue lors de l'envoi du message. Veuillez réessayer."
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.social-link {
  @apply flex items-center gap-3 rounded-md border border-zinc-200 p-3 text-sm text-zinc-700 transition-colors hover:border-zinc-400;
}
</style>
