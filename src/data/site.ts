/** Datos globales del sitio: identidad, navegación y canales de contacto. */

export const site = {
  name: 'Luk Zhou Studio',
  title: 'LUK ZHOU STUDIO — Producción Audiovisual & Filmmaking · Menorca',
  description:
    'Luk Zhou Studio: filmmaker y fotógrafo en Menorca. Vídeo cinematográfico de eventos y bodas, fotografía de inmuebles y contenido para redes sociales.',
  lang: 'es',
  themeColor: '#090e10',
  place: 'Menorca · Illes Balears',
} as const;

export const navLinks = [
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Reseñas', href: '/#resenas' },
  { label: 'Contacto', href: '/#contacto' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const instagram = {
  handle: '@_zhou_studio',
  url: 'https://www.instagram.com/_zhou_studio/',
} as const;

const whatsappNumber = '34641107735';
const whatsappMessage =
  'Hola. Me interesa tu trabajo de producción audiovisual. ¿Qué día te vendría bien que hagamos una videollamada para hablar de una idea?';

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

/**
 * URL de la aplicación web de Google Apps Script que recibe el formulario de
 * contacto y te lo reenvía por email (código y despliegue en apps-script/).
 * Termina en /exec. Es pública por diseño: no contiene ningún secreto.
 */
export const contactEndpoint = '';
