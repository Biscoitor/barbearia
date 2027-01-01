import heroBarberPortrait from './hero-barber-portrait.webp';
import serviceMensHaircut from './service-mens-haircut.webp';
import serviceBeardDesign from './service-beard-design.webp';
import serviceFullCare from './service-full-care.webp';
import productMattePomade from './product-matte-pomade.webp';
import productBeardOil from './product-beard-oil.webp';
import productBeardBalm from './product-beard-balm.webp';
import productCharcoalShampoo from './product-charcoal-shampoo.webp';
import galleryDegrade from './gallery-degrade.webp';
import galleryBarba from './gallery-barba.webp';
import galleryCorteBarba from './gallery-corte-barba.webp';
import galleryAmbiente from './gallery-ambiente.webp';
import type { ProductImageKey, ServiceCategory } from '@/types/barbershop';

export const HERO_MEDIA = {
  src: heroBarberPortrait,
  alt: 'Retrato em preto e branco de homem com barba alinhada e corte degradê moderno em uma barbearia',
} as const;

export const ABOUT_MEDIA = {
  src: serviceFullCare,
  alt: 'Interior de barbearia com cadeira clássica de couro e iluminação industrial',
} as const;

export const SERVICE_CARD_IMAGES: Record<ServiceCategory, string> = {
  cortes: serviceMensHaircut,
  barba: serviceBeardDesign,
  cuidados: serviceFullCare,
};

export const PRODUCT_IMAGES: Record<ProductImageKey, string> = {
  'matte-pomade': productMattePomade,
  'beard-oil': productBeardOil,
  'beard-balm': productBeardBalm,
  'charcoal-shampoo': productCharcoalShampoo,
};

// Troque pelas fotos do cliente. Com a lista vazia, a galeria não aparece.
export const GALLERY_IMAGES: { src: string; alt: string; label: string }[] = [
  { src: galleryDegrade, alt: 'Homem de perfil com corte degradê', label: 'Degradê' },
  { src: galleryBarba, alt: 'Barba cheia alinhada vista de perto', label: 'Barba alinhada' },
  { src: galleryCorteBarba, alt: 'Homem com corte social e barba feita', label: 'Corte + barba' },
  { src: galleryAmbiente, alt: 'Cadeiras e espelhos da barbearia', label: 'Nosso espaço' },
];
