<template>
  <span class="badge">
    <span :class="['h-1.5 w-1.5 rounded-full', dotClass]"></span>
    {{ label }}
  </span>
</template>

<script setup>
const props = defineProps({
  status: { type: String, default: null }
})

const STATUS = {
  upcoming: { label: 'À venir', dot: 'bg-brand-violet' },
  ongoing: { label: 'En cours', dot: 'bg-emerald-400' },
  active: { label: 'En cours', dot: 'bg-emerald-400' },
  past: { label: 'Terminé', dot: 'bg-zinc-500' },
  completed: { label: 'Terminé', dot: 'bg-zinc-500' }
}

const label = computed(() => STATUS[props.status]?.label ?? 'Programmé')
const dotClass = computed(() => STATUS[props.status]?.dot ?? 'bg-zinc-500')
</script>
