import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // vite-ssg : génère le HTML complet de la page au build, pour que Google lise le contenu directement
  ssgOptions: {
    formatting: 'minify',
    // CSS critique placé directement dans la page ; la feuille complète se charge sans bloquer l'affichage
    beastiesOptions: { preload: 'media', preloadFonts: false }
  }
})
