/**
 * Reseñas de clientes de la home.
 * PROVISIONAL: textos de relleno hasta tener reseñas reales.
 */
export interface Review {
  quote: string;
  author: string;
  /** Servicio o tipo de proyecto. */
  project: string;
}

export const reviews: Review[] = [
  {
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet.',
    author: 'Nombre Apellido',
    project: 'Bodas',
  },
  {
    quote:
      'Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper, maecenas faucibus mollis interdum.',
    author: 'Nombre Apellido',
    project: 'Eventos',
  },
  {
    quote:
      'Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur, nullam quis risus eget urna mollis.',
    author: 'Nombre Apellido',
    project: 'Inmuebles',
  },
  {
    quote:
      'Maecenas sed diam eget risus varius blandit sit amet non magna. Curabitur blandit tempus porttitor, etiam porta sem malesuada magna.',
    author: 'Nombre Apellido',
    project: 'Redes Sociales',
  },
];
