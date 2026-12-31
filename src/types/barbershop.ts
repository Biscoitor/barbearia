export type NavSection = 'inicio' | 'catalogo' | 'sobre' | 'contato';

export type ServiceCategory = 'cortes' | 'barba' | 'cuidados';

export type CatalogFilter = 'todos' | ServiceCategory | 'produtos';

export type ProductImageKey =
  | 'matte-pomade'
  | 'beard-oil'
  | 'beard-balm'
  | 'charcoal-shampoo';

export interface NavItem {
  id: NavSection;
  label: string;
}

export interface ServiceHighlightCard {
  id: string;
  category: ServiceCategory;
  titleLines: [string, string];
  ariaLabel: string;
  imageAlt: string;
}

export interface BarberService {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMinutes: number;
  price: number;
  description: string;
}

export interface GroomingProduct {
  id: string;
  name: string;
  category: 'produtos';
  volume: string;
  price: number;
  description: string;
  imageKey: ProductImageKey;
  imageAlt: string;
}

export interface MasterBarber {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  specialty: string;
}

export interface BrandStatistic {
  id: string;
  value: string;
  label: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartSummary {
  totalItems: number;
  subtotal: number;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}
