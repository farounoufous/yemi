<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from './Icon.vue'
import ContactValue from './ContactValue.vue'
import { formEndpoint } from '../data/portfolio'
import { getEmail } from '../composables/contact'

const { t } = useI18n()
const empty = () => ({ name: '', email: '', phone: '', subject: '', message: '', _gotcha: '' })
const f = reactive(empty())
const status = ref('idle') // idle | sending | sent | error | mailto
let openedAt = 0
onMounted(() => { openedAt = Date.now() })

async function submit() {
  if (status.value === 'sending') return
  // Anti-spam : champ piège rempli ou envoi en moins de 3 s après l'ouverture de la page = robot.
  // On répond « envoyé » sans rien envoyer, pour ne donner aucun indice au robot.
  if (f._gotcha || Date.now() - openedAt < 3000) { status.value = 'sent'; return }

  // Sans service d'envoi configuré : on ouvre la messagerie du visiteur avec le message prêt.
  if (!formEndpoint) {
    const body = `${f.message}\n\n${f.name} - ${f.email} - ${f.phone}`
    window.location.href = `mailto:${getEmail()}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
    status.value = 'mailto'
    return
  }

  status.value = 'sending'
  try {
    const res = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: f.name, email: f.email, phone: f.phone, subject: f.subject, message: f.message, _subject: `[Portfolio] ${f.subject}`, _gotcha: f._gotcha })
    })
    if (!res.ok) throw new Error(String(res.status))
    Object.assign(f, empty())
    status.value = 'sent'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container narrow center">
      <span class="badge-loc">{{ t('contact.badge') }}</span>
      <h2 class="section-title tight">{{ t('contact.title') }}</h2>
      <p class="muted sub">{{ t('contact.subtitle') }}</p>

      <div class="card info wide">
        <span class="ico"><Icon name="mail" :size="26" /></span>
        <h3>{{ t('contact.email') }}</h3>
        <ContactValue kind="email" />
      </div>
      <div class="card info wide">
        <span class="ico"><Icon name="phone" :size="26" /></span>
        <h3>{{ t('contact.phone') }}</h3>
        <ContactValue kind="phone" />
      </div>
      <div class="card info wide">
        <span class="ico"><Icon name="pin" :size="26" /></span>
        <h3>{{ t('about.location') }}</h3>
        <span class="link-like">{{ t('about.locationValue') }}</span>
      </div>

      <form class="card form" toolname="contact_farou_noufous" tooldescription="Envoie un message à FAROU Noufous (développeuse Full Stack) : nom, e-mail, sujet et message." @submit.prevent="submit">
        <label>{{ t('contact.name') }}<input v-model="f.name" autocomplete="name" toolparamdescription="Nom de l’expéditeur" required :placeholder="t('contact.namePh')" /></label>
        <label>{{ t('contact.email') }}<input v-model="f.email" type="email" autocomplete="email" toolparamdescription="Adresse e-mail de l’expéditeur" required placeholder="nom@exemple.com" /></label>
        <label>{{ t('contact.phone') }}<input v-model="f.phone" type="tel" autocomplete="tel" :placeholder="t('contact.phonePh')" /></label>
        <label>{{ t('contact.subject') }}<input v-model="f.subject" required :placeholder="t('contact.subjectPh')" /></label>
        <label>{{ t('contact.message') }}<textarea v-model="f.message" toolparamdescription="Contenu du message" rows="5" required :placeholder="t('contact.messagePh')"></textarea></label>
        <div class="hp" aria-hidden="true"><label>Website<input v-model="f._gotcha" name="_gotcha" tabindex="-1" autocomplete="off" /></label></div>
        <button class="btn btn-dark" type="submit" :disabled="status === 'sending'">
          <Icon name="send" :size="18" />{{ status === 'sending' ? t('contact.sending') : t('contact.send') }}
        </button>
        <div class="form-msg-wrap" aria-live="polite">
          <p v-if="status === 'sent'" class="form-msg ok">{{ t('contact.sent') }}</p>
          <p v-else-if="status === 'mailto'" class="form-msg ok">{{ t('contact.mailtoNote') }}</p>
          <p v-else-if="status === 'error'" class="form-msg err" role="alert">{{ t('contact.error') }}</p>
        </div>
      </form>
    </div>
  </section>
</template>
