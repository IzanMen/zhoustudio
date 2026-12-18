import type { ImageMetadata } from 'astro';
import ajuntamentAlaior from '@/assets/clients/ajuntament-alaior.png';
import ajuntamentAlaiorLight from '@/assets/clients/ajuntament-alaior-light.png';
import esPort from '@/assets/clients/esport.png';
import murFinques from '@/assets/clients/mur-finques.png';
import pataNegra from '@/assets/clients/patanegra.png';
import proBox from '@/assets/clients/probox.png';
import tip from '@/assets/clients/tip.png';
import twoTwoThree from '@/assets/clients/twotwothree.png';

export interface Client {
  name: string;
  logo: ImageMetadata;
  /**
   * Versión clara ya preparada para fondo oscuro. Sin ella, el logo se pinta
   * como silueta blanca (sirve para los planos, no para escudos con detalle).
   */
  logoOnDark?: ImageMetadata;
}

/** Logos del marquee de clientes (entre el hero y Servicios), en orden de aparición. */
export const clients: Client[] = [
  { name: 'Club Deportivo Pro Box', logo: proBox },
  { name: 'Mur Finques Immobiliària', logo: murFinques },
  { name: "Ajuntament d'Alaior", logo: ajuntamentAlaior, logoOnDark: ajuntamentAlaiorLight },
  { name: 'Restaurant Es Port', logo: esPort },
  { name: 'Pata Negra Gourmet', logo: pataNegra },
  { name: 'tip', logo: tip },
  { name: 'twotwothree', logo: twoTwoThree },
];
