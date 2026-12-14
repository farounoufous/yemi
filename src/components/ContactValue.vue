<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from './Icon.vue'
import { getEmail, getPhone } from '../composables/contact'

const props = defineProps({ kind: { type: String, required: true }, compact: Boolean }) // kind : 'email' ou 'phone'
const { t } = useI18n()
const isEmail = props.kind === 'email'
const copied = ref(false)
const shown = ref(false)
let timer
const value = () => (isEmail ? getEmail() : getPhone())

async function copy() {
  const v = value()
  try {
    await navigator.clipboard.writeText(v)
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = v
      ta.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      if (!ok) throw new Error('copy')
    } catch {
      shown.value = true // copie impossible : on affiche la valeur pour que le visiteur la copie à la main
      return
    }
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2500)
}

function open() {
  window.location.href = (isEmail ? 'mailto:' : 'tel:') + value()
}
</script>

<template>
  <div :class="['cv', { compact }]">
    <div class="cv-actions">
      <button type="button" class="pill sm" @click="copy">
        <Icon :name="copied ? 'check' : 'copy'" :size="16" />
        {{ copied ? t(isEmail ? 'contact.copiedEmail' : 'contact.copiedPhone') : t(isEmail ? 'contact.copyEmail' : 'contact.copyPhone') }}
      </button>
      <button type="button" class="pill sm" @click="open">
        <Icon :name="isEmail ? 'mail' : 'phone'" :size="16" />{{ t(isEmail ? 'contact.writeEmail' : 'contact.call') }}
      </button>
    </div>
    <span class="sr-only" role="status">{{ copied ? t(isEmail ? 'contact.copiedEmail' : 'contact.copiedPhone') : '' }}</span>
    <span v-if="shown" class="cv-shown">{{ value() }}</span>
  </div>
</template>
