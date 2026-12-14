export interface Step {
  title: string;
  description: string;
}

/** Pasos de «Cómo trabajo» (sección Sobre mí), en orden. */
export const steps: Step[] = [
  {
    title: 'Estrategia y Guion',
    description:
      'No grabo sin un plan. Analizo tu negocio y preparo guiones especializados junto a un enfoque narrativo diseñado para captar la atención de tu cliente ideal desde el primer segundo.',
  },
  {
    title: 'Rodaje y Captura',
    description:
      'Producción sobre el terreno. Cobertura cinematográfica de tu evento, negocio o inmueble utilizando equipo profesional y planos aéreos con dron para conseguir un look de alta gama.',
  },
  {
    title: 'Edición y Color',
    description:
      'Donde ocurre la magia. Montaje dinámico, diseño de sonido y corrección de color profesional en DaVinci Resolve para darle a tus vídeos esa estética cinematográfica única y coherente con tu marca.',
  },
  {
    title: 'Entrega en Plazo',
    description:
      'Optimizo los tiempos de postproducción para entregarte el proyecto final exactamente en la fecha acordada, listo para publicar y empezar a rentabilizar tu inversión.',
  },
];
