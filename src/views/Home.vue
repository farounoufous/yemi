<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { projects, profile, siteUrl, siteName } from '../data/portfolio'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ContactSection from '../components/ContactSection.vue'
import FooterBar from '../components/FooterBar.vue'
import ProjectModal from '../components/ProjectModal.vue'

const route = useRoute()
const { t, locale } = useI18n()
const project = computed(() => projects.find((p) => p.id === route.params.id))

// Titre, description, aperçus de liens et données structurées lus par Google.
// L'adresse canonique est toujours la page d'accueil, même quand une fenêtre de projet est ouverte.
const title = computed(() => t('seo.title'))
const description = computed(() => t('seo.description'))
const image = siteUrl + '/og-image.png'

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { name: 'author', content: siteName },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
    { name: 'theme-color', content: '#5b6ef5' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: siteName },
    { property: 'og:locale', content: computed(() => (locale.value === 'en' ? 'en_US' : 'fr_FR')) },
    { property: 'og:url', content: siteUrl + '/' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: siteName },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image }
  ],
  link: [{ rel: 'canonical', href: siteUrl + '/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': siteUrl + '/#person',
            name: siteName,
            alternateName: ['Farou Noufous', 'Noufous Farou'],
            jobTitle: 'Développeuse Full Stack',
            description: 'Développeuse Full Stack web et mobile basée à Cotonou, Bénin, spécialisée en Vue.js, React, React Native, Node.js et Laravel.',
            url: siteUrl + '/',
            image,
            address: { '@type': 'PostalAddress', addressLocality: 'Cotonou', addressCountry: 'BJ' },
            alumniOf: {
              '@type': 'EducationalOrganization',
              name: 'Institut de Formation et de Recherche en Informatique (IFRI), Université d’Abomey-Calavi',
              url: 'https://ifri-uac.bj'
            },
            knowsAbout: ['Développement web Full Stack', 'Développement mobile', 'Vue.js', 'React', 'React Native', 'Angular', 'JavaScript', 'Node.js', 'Laravel', 'Python', 'API REST', 'MySQL', 'MongoDB', 'Progressive Web Apps', 'WebAssembly', 'Accessibilité web', 'SEO'],
            sameAs: [profile.links.github, profile.links.linkedin]
          },
          {
            '@type': 'WebSite',
            '@id': siteUrl + '/#website',
            url: siteUrl + '/',
            name: siteName,
            inLanguage: ['fr', 'en'],
            about: { '@id': siteUrl + '/#person' },
            publisher: { '@id': siteUrl + '/#person' }
          }
        ]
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
