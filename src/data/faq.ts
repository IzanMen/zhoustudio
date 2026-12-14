import type { Faq } from './services';

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

/** Preguntas frecuentes generales de la home. Las de cada servicio están en services.ts. */
export const faq: Faq[] = [
  {
    question: '¿Dónde trabajas?',
    answer: `Estoy en Menorca y trabajo en toda la isla. ${LOREM}`,
  },
  {
    question: '¿Cómo es el proceso de trabajo?',
    answer:
      'Empezamos por la estrategia y el guion. Después grabo sobre el terreno con equipo profesional y dron, edito y hago el color en DaVinci Resolve, y te entrego el proyecto en la fecha acordada, listo para publicar.',
  },
  {
    question: '¿Cuánto cuesta un proyecto?',
    answer: `Cada proyecto es distinto. ${LOREM}`,
  },
  {
    question: '¿Cumples los plazos de entrega?',
    answer:
      'Sí. Optimizo los tiempos de postproducción para entregarte el proyecto final exactamente en la fecha acordada.',
  },
  {
    question: '¿Con cuánta antelación tengo que reservar?',
    answer: LOREM,
  },
  {
    question: '¿Cómo recibo el material final?',
    answer: `Listo para publicar y empezar a rentabilizar tu inversión. ${LOREM}`,
  },
];
