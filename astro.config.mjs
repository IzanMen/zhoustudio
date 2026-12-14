// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Sitio 100 % estático: el build genera HTML, CSS, JS e imágenes y nada se
 * ejecuta en servidor. El formulario de contacto lo procesa Google Apps Script
 * (ver apps-script/contact.gs).
 */
export default defineConfig({
  trailingSlash: 'never',
  build: {
    format: 'file',
    // El CSS completo pesa pocos KB: inline elimina la petición bloqueante.
    inlineStylesheets: 'always',
  },
  compressHTML: true,

  // Precarga los enlaces internos al pasar el ratón (navegación instantánea).
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // Tipografías variables autoalojadas (subconjunto latin) en el repo: el build
  // no depende de la red y en runtime no hay peticiones a terceros.
  fonts: [
    {
      // Display: Archivo con eje de anchura; se usa expandida (wdth 125).
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/archivo-latin-variable.woff2'],
            weight: '100 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/inter-latin-variable.woff2'],
            weight: '100 900',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
    {
      // Monoespaciada para el HUD de cámara: timecode, rótulos, contadores.
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      fallbacks: ['monospace'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/jetbrains-mono-latin-variable.woff2'],
            weight: '100 800',
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
