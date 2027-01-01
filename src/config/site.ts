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
  // Se o cliente já usa um aplicativo de agenda, cole o link aqui: os botões abrem ele.
  bookingUrl: '' as string,
  // Link do Apps Script (google-agenda/COMO-INSTALAR.md). Preenchido, o site marca direto
  // no Google Agenda do barbeiro. Vazio, o pedido vai pelo WhatsApp.
  calendarApiUrl:
    'https://script.google.com/macros/s/AKfycbwys4QO_Xl7_CaqV3f5LnVFLGQpwrpG19_3Kl55Zn_1-8tqAusbyWK3lRaDN_kJXrWOcA/exec' as string,
  // Horários oferecidos no pedido de horário. Mantenha igual ao texto de `hours`.
  // Para pausa de almoço, use dois períodos: [['09:00', '12:00'], ['14:00', '19:00']].
  schedule: {
    slotMinutes: 30,
    daysAhead: 14,
    weekly: {
      0: [], // domingo
      1: [['09:00', '19:00']],
      2: [['09:00', '19:00']],
      3: [['09:00', '19:00']],
      4: [['09:00', '19:00']],
      5: [['09:00', '19:00']],
      6: [['09:00', '19:00']],
    } as Record<number, [string, string][]>,
  },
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
