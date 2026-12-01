import { createI18n } from 'vue-i18n'
import fr from './locales/fr.json'
import en from './locales/en.json'

// Pas de localStorage ni de document ici : ce fichier est aussi exécuté pendant le build,
// où ils n'existent pas. La langue enregistrée est relue dans App.vue (onMounted).
export function createI18nInstance() {
  return createI18n({
    legacy: false,
    locale: 'fr',
    fallbackLocale: 'fr',
    messages: { fr, en }
  })
}
