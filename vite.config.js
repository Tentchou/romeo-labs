import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { config } from './src/config.js'

// `base` : le chemin sous lequel le site est servi.
//   - "/" en local, ou avec un nom de domaine à vous ;
//   - "/nom-du-depot/" sur GitHub Pages sans nom de domaine.
// Le workflow GitHub Actions le calcule tout seul et le passe dans BASE_PATH.
const base = process.env.BASE_PATH || '/'

// Remplace %SITE_URL% dans index.html par l'adresse écrite dans src/config.js.
// LinkedIn, WhatsApp et Facebook exigent une adresse complète pour l'image d'aperçu.
const siteUrl = {
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', config.siteUrl),
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteUrl],
})
