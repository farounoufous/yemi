<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { projects, profile, siteUrl } from '../data/portfolio'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ContactSection from '../components/ContactSection.vue'
import FooterBar from '../components/FooterBar.vue'
import ProjectModal from '../components/ProjectModal.vue'

const route = useRoute()
const { t } = useI18n()
const project = computed(() => projects.find((p) => p.id === route.params.id))

// Titre, description et données structurées lus par Google et les aperçus de liens.
// L'adresse canonique est toujours la page d'accueil, même quand une fenêtre de projet est ouverte.
const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: siteUrl + '/' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description }
  ],
  link: [{ rel: 'canonical', href: siteUrl + '/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Farou Noufous',
        jobTitle: 'Full Stack Developer',
        url: siteUrl + '/',
        address: { '@type': 'PostalAddress', addressLocality: 'Cotonou', addressCountry: 'BJ' },
        knowsAbout: ['Vue.js', 'React', 'Node.js', 'Python'],
        sameAs: [profile.links.github, profile.links.linkedin]
      })
    }
  ]
})
</script>

<template>
  <main>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <FooterBar />
  <ProjectModal v-if="project" :key="project.id" :project="project" />
</template>