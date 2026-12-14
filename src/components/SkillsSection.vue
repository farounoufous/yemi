<script setup>
import { useI18n } from 'vue-i18n'
import { skillGroups } from '../data/portfolio'
const { t } = useI18n()
</script>

<template>
  <section id="skills" class="section">
    <div class="container narrow">
      <h2 class="section-title">{{ t('skills.title') }}</h2>
      <div class="skill-groups">
        <div v-for="g in skillGroups" :key="g.id" class="card skill-card">
          <h3>{{ t('skills.groups.' + g.id) }}</h3>
          <div class="tags"><span v-for="s in g.items" :key="s.t || s" class="tag">{{ s.t ? t('skills.items.' + s.t) : s }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
