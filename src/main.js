import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router'
import { createI18nInstance } from './i18n'
import './style.css'

// vite-ssg génère le HTML de chaque page au moment du build (npm run build),
// puis le navigateur « réveille » la page comme une application Vue normale.
export const createApp = ViteSSG(App, { routes, scrollBehavior }, ({ app }) => {
  app.use(createI18nInstance())
})
