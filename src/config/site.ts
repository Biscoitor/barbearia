export const SITE_CONFIG = {
  // Dados ilustrativos: substitua estas informações antes de apresentar o site.
  brandName: 'Sua Barbearia',
  shortName: 'SUA MARCA',
  subtitle: 'BARBEARIA',
  tagline: 'Estilo. Caráter. Presença.',
  description:
    'Barbearia urbana com cortes, barba e cuidados feitos para o seu estilo.',
  address: {
    street: 'Rua Exemplo, 123',
    streetWithDistrict: 'Rua Exemplo, 123 — Seu bairro',
    cityState: 'Sua cidade, UF',
    zipCode: 'CEP 00000-000',
  },
  hours: {
    open: 'Segunda a Sábado · 09:00 às 19:00',
    openShort: 'Seg a Sáb, 9h às 19h',
    closed: 'Domingo · Fechado',
  },
  contact: {
    phone: '(99) 9999-9999',
    email: 'contato@exemplo.com.br',
    whatsapp: '559999999999',
  },
  social: {
    // Substitua pelos links reais da barbearia antes do deploy definitivo.
    instagramUrl: '',
    vkUrl: '',
  },
  storageKeys: {
    cart: 'bronx_barbershop_cart_v1',
  },
} as const;
