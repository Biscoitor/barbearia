import type {
  BarberService,
  BrandStatistic,
  CatalogFilter,
  GroomingProduct,
  MasterBarber,
  NavItem,
  ServiceHighlightCard,
} from '../types/barbershop';

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
];

export const SERVICE_CARDS: ServiceHighlightCard[] = [
  {
    id: 'card-cortes',
    category: 'cortes',
    titleLines: ['CORTES', 'MASCULINOS'],
    ariaLabel: 'Explorar Cortes Masculinos no catálogo',
    imageAlt: 'Corte masculino degradê de precisão em fotografia monocromática',
  },
  {
    id: 'card-barba',
    category: 'barba',
    titleLines: ['DESIGN', 'DE BARBA'],
    ariaLabel: 'Explorar Design de Barba no catálogo',
    imageAlt: 'Barba cheia esculpida com linhas precisas em fotografia monocromática',
  },
  {
    id: 'card-cuidados',
    category: 'cuidados',
    titleLines: ['CUIDADO', 'COMPLETO'],
    ariaLabel: 'Explorar Cuidado Completo no catálogo',
    imageAlt: 'Cadeira clássica de barbearia em couro preto sob iluminação dramática',
  },
];

export const SERVICES: BarberService[] = [
  {
    id: 'srv-corte-bronx',
    name: 'Corte Clássico',
    category: 'cortes',
    durationMinutes: 45,
    price: 85,
    description:
      'Corte personalizado na tesoura e máquina com lavagem revigorante e finalização matte.',
  },
  {
    id: 'srv-skin-fade',
    name: 'Skin Fade Urbano',
    category: 'cortes',
    durationMinutes: 50,
    price: 95,
    description:
      'Degradê zerado na navalha com transição milimétrica e acabamento geométrico.',
  },
  {
    id: 'srv-corte-maquina',
    name: 'Corte na Máquina',
    category: 'cortes',
    durationMinutes: 30,
    price: 60,
    description:
      'Execução ágil e uniforme com até dois pentes, pezinho na navalha e lavagem.',
  },
  {
    id: 'srv-design-barba',
    name: 'Design de Barba',
    category: 'barba',
    durationMinutes: 35,
    price: 70,
    description:
      'Modelagem estrutural, toalha quente aromática, navalha de precisão e óleo hidratante.',
  },
  {
    id: 'srv-barba-tradicional',
    name: 'Barbear Tradicional',
    category: 'barba',
    durationMinutes: 40,
    price: 75,
    description:
      'Ritual clássico de barbear rente com espuma aquecida, duas passagens de navalha e loção calmante.',
  },
  {
    id: 'srv-camuflagem',
    name: 'Camuflagem de Fios',
    category: 'barba',
    durationMinutes: 30,
    price: 65,
    description:
      'Tonalização natural para barba ou cabelo que suaviza fios brancos sem aspecto artificial.',
  },
  {
    id: 'srv-combo-bronx',
    name: 'Combo Corte + Barba',
    category: 'cuidados',
    durationMinutes: 75,
    price: 140,
    description:
      'Experiência completa unindo corte sob medida, design de barba com toalha quente e finalização.',
  },
  {
    id: 'srv-detox-facial',
    name: 'Cuidado Facial Carvão',
    category: 'cuidados',
    durationMinutes: 35,
    price: 80,
    description:
      'Esfoliação urbana, vapor de ozônio, máscara purificante de carvão ativado e hidratação.',
  },
  {
    id: 'srv-ritual-executivo',
    name: 'Ritual Executivo',
    category: 'cuidados',
    durationMinutes: 100,
    price: 195,
    description:
      'Corte, barba tradicional, tratamento facial de carvão ativado e massagem craniana.',
  },
];

export const PRODUCTS: GroomingProduct[] = [
  {
    id: 'prd-pomada-matte',
    name: 'Pomada Matte',
    category: 'produtos',
    volume: '90g',
    price: 68,
    description:
      'Fixação alta com efeito seco natural e textura remodelável ao longo do dia.',
    imageKey: 'matte-pomade',
    imageAlt: 'Lata preta fosca de pomada matte sobre pedra ardósia escura',
  },
  {
    id: 'prd-oleo-barba',
    name: 'Óleo de Barba Cedro & Pimenta',
    category: 'produtos',
    volume: '30ml',
    price: 74,
    description:
      'Blend de óleos vegetais prensados a frio que amacia fios grossos e nutre a pele.',
    imageKey: 'beard-oil',
    imageAlt:
      'Frasco conta-gotas escuro do Óleo de Barba Cedro e Pimenta sobre concreto industrial',
  },
  {
    id: 'prd-balm-barba',
    name: 'Balm Modelador',
    category: 'produtos',
    volume: '100ml',
    price: 62,
    description:
      'Controle leve de frizz e alinhamento disciplinado sem deixar resíduos oleosos.',
    imageKey: 'beard-balm',
    imageAlt:
      'Pote cilíndrico preto de balm modelador ao lado de pente metálico em bancada industrial',
  },
  {
    id: 'prd-shampoo-carvao',
    name: 'Shampoo Detox Carvão Ativado',
    category: 'produtos',
    volume: '250ml',
    price: 58,
    description:
      'Limpeza profunda para cabelo e barba que remove impurezas urbanas e oleosidade.',
    imageKey: 'charcoal-shampoo',
    imageAlt:
      'Frasco pump preto fosco do Shampoo Detox Carvão Ativado sobre superfície de aço escovado',
  },
];

export const MASTER_BARBERS: MasterBarber[] = [
  {
    id: 'brb-lucas',
    name: 'Lucas Ferreira',
    role: 'Barbeiro Mestre & Fundador',
    experienceYears: 12,
    specialty: 'Skin fade geométrico e cortes clássicos na tesoura',
  },
  {
    id: 'brb-rafael',
    name: 'Rafael Duarte',
    role: 'Especialista em Barba',
    experienceYears: 9,
    specialty: 'Escultura de barba cheia e barbear tradicional na navalha',
  },
  {
    id: 'brb-thiago',
    name: 'Thiago Nogueira',
    role: 'Barbeiro Sênior',
    experienceYears: 8,
    specialty: 'Cortes texturizados urbanos e visagismo masculino',
  },
  {
    id: 'brb-marcelo',
    name: 'Marcelo Costa',
    role: 'Especialista em Cuidado Completo',
    experienceYears: 7,
    specialty: 'Ritual executivo, toalha quente e tratamentos faciais',
  },
];

export const STATISTICS: BrandStatistic[] = [
  { id: 'stat-experience', value: '10+', label: 'ANOS DE EXPERIÊNCIA' },
  { id: 'stat-clients', value: '5 000+', label: 'CLIENTES SATISFEITOS' },
  { id: 'stat-masters', value: '12', label: 'MESTRES' },
  { id: 'stat-result', value: '100%', label: 'RESULTADO ESTILOSO' },
];

export const CATEGORY_LABELS: Record<CatalogFilter, string> = {
  todos: 'Todos',
  cortes: 'Cortes Masculinos',
  barba: 'Design de Barba',
  cuidados: 'Cuidado Completo',
  produtos: 'Produtos',
};
