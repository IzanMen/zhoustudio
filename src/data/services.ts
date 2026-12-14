import type { ImageMetadata } from 'astro';
import eventosCover from '@/assets/works/eventos/foto-08.jpg';
import inmueblesCover from '@/assets/works/inmuebles/foto-02.jpg';
import redesCover from '@/assets/works/redes-sociales/foto-01.jpg';
import bodasCover from '@/assets/thumbs/mxg8KIT5Xa8.jpg';

export interface Video {
  /** ID del vídeo de YouTube. */
  id: string;
  title: string;
  description: string;
  vertical?: boolean;
  /** Portada (miniatura de YouTube guardada en src/assets/thumbs/<id>.jpg). */
  thumb: ImageMetadata;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  /** Rótulo corto bajo el título (tipos de trabajo). */
  tagline: string;
  description: string;
  cover: ImageMetadata;
  /** object-position de la portada en los paneles de la home. */
  coverPosition?: string;
  videos: Video[];
  /** Fotos de src/assets/works/<slug>/, ordenadas por nombre. */
  photos: ImageMetadata[];
  /** Huecos «Próximamente» que se muestran mientras faltan trabajos. */
  upcoming?: number;
  faq: Faq[];
}

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.';

// ── Recursos ────────────────────────────────────────────────────────────────
// import.meta.glob exige literales: un glob para miniaturas y otro para fotos.

const thumbs = import.meta.glob<{ default: ImageMetadata }>('/src/assets/thumbs/*.jpg', {
  eager: true,
});
const photoFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/works/*/*.jpg', {
  eager: true,
});

function video(id: string, title: string, description: string, vertical = false): Video {
  const thumb = thumbs[`/src/assets/thumbs/${id}.jpg`];
  if (!thumb) throw new Error(`Falta la miniatura src/assets/thumbs/${id}.jpg`);
  return { id, title, description, vertical, thumb: thumb.default };
}

function photosOf(slug: string): ImageMetadata[] {
  const prefix = `/src/assets/works/${slug}/`;
  return Object.keys(photoFiles)
    .filter((path) => path.startsWith(prefix))
    .sort()
    .map((path) => photoFiles[path].default);
}

// ── Servicios (orden de la home) ────────────────────────────────────────────

export const services: Service[] = [
  {
    slug: 'eventos',
    title: 'Eventos',
    tagline: 'Aftermovies · Deporte · Celebraciones',
    description:
      'Aftermovies y eventos cubiertos con un enfoque cinematográfico: la energía del momento, contada para que se pueda volver a vivir.',
    cover: eventosCover,
    coverPosition: '50% 30%',
    videos: [
      video(
        'QfpvjMPxLxA',
        'Raúl · Debut Neoprofesional',
        'Clip de presentación y cobertura de combate para el boxeador Raúl. Captura en alta velocidad de la acción en el ring, diseño de sonido agresivo y edición dinámica orientada a transmitir la fuerza del evento deportivo.',
      ),
      video(
        'tiwKPNm1JLc',
        'ProBox · Crónica de una Velada',
        'Cobertura multicámara y edición de ritmo frenético para la velada del Club ProBox. Captura de la acción en el ring, sonido ambiente inmersivo y un trabajo de color grading avanzado para transmitir la atmósfera cruda, deportiva y profesional del boxeo en vivo.',
      ),
    ],
    photos: photosOf('eventos'),
    faq: [
      {
        question: '¿Qué tipo de eventos cubres?',
        answer: `Deportivos, fiestas, presentaciones de marca y celebraciones privadas. ${LOREM}`,
      },
      {
        question: '¿Grabas con varias cámaras?',
        answer: `Sí, en eventos como las veladas de boxeo trabajo con cobertura multicámara. ${LOREM}`,
      },
      { question: '¿Cuándo recibo el aftermovie?', answer: LOREM },
      { question: '¿Puedo pedir también fotografías del evento?', answer: LOREM },
    ],
  },
  {
    slug: 'bodas',
    title: 'Bodas',
    tagline: 'Ceremonia · Celebración · Fiesta',
    description:
      'Cobertura cinematográfica de vuestra boda, de la ceremonia a la fiesta, para revivir cada momento como si fuera una película.',
    cover: bodasCover,
    coverPosition: '78% 50%',
    videos: [
      video(
        'mxg8KIT5Xa8',
        'Quim & Aida · Boda & Fiesta',
        "Cobertura cinematográfica completa del enlace de Quim y Aida. Captura de momentos clave en la ceremonia oficial y edición de alto ritmo estilo 'aftermovie' para la gran fiesta posterior, utilizando iluminación creativa y diseño de sonido dinámico para revivir la energía del evento.",
      ),
    ],
    photos: photosOf('bodas'),
    upcoming: 2,
    faq: [
      { question: '¿Con cuánta antelación debemos reservar?', answer: LOREM },
      { question: '¿Qué incluye la cobertura de la boda?', answer: LOREM },
      { question: '¿Os desplazáis a cualquier lugar de la isla?', answer: LOREM },
      { question: '¿Cuándo recibiremos el vídeo?', answer: LOREM },
    ],
  },
  {
    slug: 'inmuebles',
    title: 'Inmuebles',
    tagline: 'Interiores · Exteriores · Vistas aéreas',
    description:
      'Interiores, exteriores y propiedades para inmobiliarias y agencias, con luz cuidada y encuadres que realzan cada estancia.',
    cover: inmueblesCover,
    coverPosition: '40% 50%',
    videos: [
      video(
        'ounyaNUDEy4',
        'Sa Plana Nova: Vistas desde el Cielo',
        'Cobertura aérea completa de la Finca Sa Plana Nova. Planos fluidos y estables de la propiedad, color grading avanzado para potenciar la luz natural de Mallorca y un montaje diseñado para transmitir tranquilidad y exclusividad.',
      ),
    ],
    photos: photosOf('inmuebles'),
    faq: [
      {
        question: '¿Haces también planos con dron?',
        answer: `Sí. Los planos aéreos con dron muestran la propiedad y su entorno como ninguna otra imagen. ${LOREM}`,
      },
      { question: '¿Cuánto tarda la sesión en un inmueble?', answer: LOREM },
      { question: '¿En qué formato entregas las fotografías?', answer: LOREM },
      { question: '¿Trabajas con agencias inmobiliarias?', answer: LOREM },
    ],
  },
  {
    slug: 'redes-sociales',
    title: 'Redes Sociales',
    tagline: 'Reels · Marca · Producto',
    description:
      'Vídeos de alto impacto y gestión integral de contenido para marcas: piezas pensadas para captar la atención desde el primer segundo.',
    cover: redesCover,
    coverPosition: '30% 60%',
    videos: [
      video(
        'y7MfPg_JSyQ',
        'Receta de Autor: Pulpo y Sobrasada',
        'Cápsula audiovisual y cobertura paso a paso de la creación culinaria del Chef Joan Caballo para Es Port Fornells. Edición ágil, iluminación cuidada y color grading diseñado para potenciar la frescura del producto y la identidad gastronómica del restaurante.',
        true,
      ),
      video(
        'KUBaZooAmHg',
        'Agustín Carmona: Corte & Estética',
        'Spot promocional para la presentación del nuevo servicio combinado de la peluquería de Agustín Carmona. Una pieza dinámica con un ritmo de edición ágil y estética urbana, orientada a generar reservas inmediatas y dar a conocer la nueva línea de negocio del local.',
        true,
      ),
    ],
    photos: photosOf('redes-sociales'),
    faq: [
      {
        question: '¿Preparas también el guion?',
        answer:
          'Sí. No grabo sin un plan: analizo tu negocio y preparo guiones con un enfoque narrativo diseñado para captar la atención de tu cliente ideal desde el primer segundo.',
      },
      { question: '¿Gestionas también la publicación?', answer: LOREM },
      { question: '¿Cuántas piezas incluye cada sesión?', answer: LOREM },
      { question: '¿Trabajas con contratos mensuales?', answer: LOREM },
    ],
  },
];

export const serviceHref = (service: Service) => `/servicios/${service.slug}`;
