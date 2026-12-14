import type { ImageMetadata } from 'astro';
import ajuntamentAlaior from '@/assets/clients/ajuntament-alaior.png';
import esPort from '@/assets/clients/esport.png';
import murFinques from '@/assets/clients/mur-finques.png';
import pataNegra from '@/assets/clients/patanegra.png';
import proBox from '@/assets/clients/probox.png';
import tip from '@/assets/clients/tip.png';
import twoTwoThree from '@/assets/clients/twotwothree.png';

export interface Client {
  name: string;
  logo: ImageMetadata;
}

/** Logos del marquee «Confían en mi trabajo», en orden de aparición. */
export const clients: Client[] = [
  { name: 'Club Deportivo Pro Box', logo: proBox },
  { name: 'Mur Finques Immobiliària', logo: murFinques },
  { name: "Ajuntament d'Alaior", logo: ajuntamentAlaior },
  { name: 'Restaurant Es Port', logo: esPort },
  { name: 'Pata Negra Gourmet', logo: pataNegra },
  { name: 'tip', logo: tip },
  { name: 'twotwothree', logo: twoTwoThree },
];
