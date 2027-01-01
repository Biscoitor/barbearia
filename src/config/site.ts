export const SITE_CONFIG = {
  // Barbearia fictícia para demonstração: substitua pelos dados reais do cliente.
  // Ao publicar para um cliente, deixe demoNotice vazio ('') para ocultar o aviso.
  demoNotice: 'Site de demonstração. Nome, equipe, preços e endereço são fictícios.' as string,
  brandName: 'Barbearia Cobogó',
  shortName: 'COBOGÓ',
  subtitle: 'BARBEARIA',
  tagline: 'Estilo. Caráter. Presença.',
  description:
    'Barbearia urbana com cortes, barba e cuidados feitos para o seu estilo.',
  // 'agendamento' ou 'ordem-de-chegada': muda os botões, os avisos e a mensagem do WhatsApp.
  serviceMode: 'agendamento' as 'agendamento' | 'ordem-de-chegada',
  address: {
    street: 'Rua das Tesouras, 100',
    streetWithDistrict: 'Rua das Tesouras, 100 — Centro',
    cityState: 'Vila Modelo, SP',
    zipCode: 'CEP 00000-000',
  },
  hours: {
    open: 'Segunda a Sábado · 09:00 às 19:00',
    openShort: 'Seg a Sáb, 9h às 19h',
    closed: 'Domingo · Fechado',
  },
  contact: {
    phone: '(99) 9999-9999',
    // 55 + DDD + número, só dígitos. Na demonstração é o do vendedor; troque pelo do cliente.
    // Vazio, o WhatsApp pede para a pessoa escolher o contato.
    whatsapp: '5599985297332',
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
