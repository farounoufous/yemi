<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import NavBar from './components/NavBar.vue'

const { locale } = useI18n()

// <html lang="..."> suit la langue choisie (et vaut "fr" dans la page prérendue)
useHead({ htmlAttrs: { lang: computed(() => locale.value) } })

// Après l'affichage, on applique la langue enregistrée par le visiteur.
// Le HTML prérendu est toujours en français, d'où ce réglage seulement côté navigateur.
onMounted(() => {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'fr' || saved === 'en') locale.value = saved
  } catch { /* stockage indisponible : on garde le français */ }
})
</script>

<template>
  <NavBar />
  <router-view />
</template>
