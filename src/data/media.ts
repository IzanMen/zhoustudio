/**
 * Vídeos y pósters servidos tal cual desde public/media (los vídeos no pasan
 * por el pipeline de imágenes de Astro).
 */
export const media = {
  hero: {
    /** Fotograma del primer plano ya visible (el vídeo arranca con un fundido desde negro). */
    poster: { small: '/media/hero-poster-800.webp', large: '/media/hero-poster-1600.webp' },
    /** Segundo en el que termina el fundido inicial: el vídeo empieza ahí. */
    startAt: 0.72,
    mobile: '/media/hero-720.mp4',
    desktop: '/media/hero-1080.mp4',
  },
  presentation: {
    poster: '/media/presentacion-poster.jpg',
    video: '/media/presentacion.mp4',
  },
} as const;
