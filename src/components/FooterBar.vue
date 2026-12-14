<script setup>
import { useI18n } from 'vue-i18n'
import Icon from './Icon.vue'
import ContactValue from './ContactValue.vue'
import { getEmail } from '../composables/contact'
import { profile } from '../data/portfolio'

const { t } = useI18n()
const links = ['about', 'skills', 'projects', 'contact']
const year = new Date().getFullYear()
const writeEmail = () => { window.location.href = 'mailto:' + getEmail() }
</script>

<template>
  <footer class="footer">
    <div class="container footer-in">
      <div class="f-brand">
        <router-link class="logo" :to="{ name: 'home', hash: '#home' }">{{ t('nav.logo') }}</router-link>
        <p class="muted">{{ t('footer.tagline') }}</p>
        <div class="f-social">
          <a class="f-ico" :href="profile.links.github" target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" :size="18" /></a>
          <a class="f-ico" :href="profile.links.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" :size="18" /></a>
          <button type="button" class="f-ico" :aria-label="t('contact.writeEmail')" @click="writeEmail"><Icon name="mail" :size="18" /></button>
        </div>
      </div>

      <nav class="f-col" :aria-label="t('footer.nav')">
        <h3>{{ t('footer.nav') }}</h3>
        <router-link v-for="l in links" :key="l" :to="{ name: 'home', hash: '#' + l }">{{ t('nav.' + l) }}</router-link>
      </nav>

      <div class="f-col">
        <h3>{{ t('footer.contact') }}</h3>
        <ContactValue kind="email" compact />
        <ContactValue kind="phone" compact />
        <span>{{ t('about.locationValue') }}</span>
      </div>
    </div>

    <div class="container f-bottom">
      <p>{{ t('footer.rights', { year }) }}</p>
      <router-link class="f-top" :to="{ name: 'home', hash: '#home' }">
        {{ t('footer.top') }}<Icon name="arrow" :size="16" />
      </router-link>
    </div>
  </footer>
</template>