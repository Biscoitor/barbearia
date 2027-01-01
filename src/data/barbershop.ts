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
    titleLines: ['BARBA E', 'PIGMENTAÇÃO'],
    ariaLabel: 'Explorar Barba e Pigmentação no catálogo',
    imageAlt: 'Barba cheia esculpida com linhas precisas em fotografia monocromática',
  },
  {
    id: 'card-cuidados',
    category: 'cuidados',
    titleLines: ['COMBOS', 'E CUIDADOS'],
    ariaLabel: 'Explorar Combos e Cuidados no catálogo',
    imageAlt: 'Cadeira clássica de barbearia em couro preto sob iluminação dramática',
  },
];

export const SERVICES: BarberService[] = [
  {
    id: 'srv-corte-bronx',
    name: 'Corte Social',
    category: 'cortes',
    durationMinutes: 40,
    price: 30,
    description:
      'Corte na tesoura e na máquina, com acabamento no pezinho.',
  },
  {
    id: 'srv-skin-fade',
    name: 'Degradê',
    category: 'cortes',
    durationMinutes: 45,
    price: 35,
    description:
      'Degradê baixo, médio ou alto, com acabamento na navalha.',
  },
  {
    id: 'srv-corte-maquina',
    name: 'Corte na Máquina',
    category: 'cortes',
    durationMinutes: 30,
    price: 30,
    description:
      'Corte rápido e uniforme, com pezinho na navalha.',
  },
  {
    id: 'srv-design-barba',
    name: 'Barba',
    category: 'barba',
    durationMinutes: 30,
    price: 25,
    description:
      'Barba alinhada na máquina e na navalha, do jeito que você gosta.',
  },
  {
    id: 'srv-barba-tradicional',
    name: 'Barba na Navalha',
    category: 'barba',
    durationMinutes: 40,
    price: 30,
    description:
      'Barba feita na navalha com toalha quente e loção.',
  },
  {
    id: 'srv-camuflagem',
    name: 'Pigmentação',
    category: 'barba',
    durationMinutes: 30,
    price: 30,
    description:
      'Pigmentação na barba ou no cabelo para cobrir falhas e fios brancos.',
  },
  {
    id: 'srv-combo-bronx',
    name: 'Corte + Barba',
    category: 'cuidados',
    durationMinutes: 75,
    price: 50,
    description:
      'Corte e barba no mesmo atendimento, com toalha quente e finalização.',
  },
  {
    id: 'srv-detox-facial',
    name: 'Limpeza de Pele',
    category: 'cuidados',
    durationMinutes: 35,
    price: 40,
    description:
      'Esfoliação, máscara de carvão ativado e hidratação.',
  },
  {
    id: 'srv-ritual-executivo',
    name: 'Corte + Barba + Sobrancelha',
    category: 'cuidados',
    durationMinutes: 90,
    price: 60,
    description:
      'O visual completo: corte, barba e sobrancelha alinhados.',
  },
];

export const PRODUCTS: GroomingProduct[] = [
  {
    id: 'prd-pomada-matte',
    name: 'Pomada Matte',
    category: 'produtos',
    volume: '90g',
    price: 35,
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
    price: 30,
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
    price: 28,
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
    price: 25,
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
    specialty: 'Degradê e corte social na tesoura',
  },
  {
    id: 'brb-rafael',
    name: 'Rafael Duarte',
    role: 'Especialista em Barba',
    experienceYears: 9,
    specialty: 'Barba cheia e barba na navalha',
  },
  {
    id: 'brb-thiago',
    name: 'Thiago Nogueira',
    role: 'Barbeiro Sênior',
    experienceYears: 8,
    specialty: 'Cortes modernos e degradê',
  },
  {
    id: 'brb-marcelo',
    name: 'Marcelo Costa',
    role: 'Especialista em Combos',
    experienceYears: 7,
    specialty: 'Corte, barba e sobrancelha no mesmo atendimento',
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
  barba: 'Barba e Pigmentação',
  cuidados: 'Combos e Cuidados',
  produtos: 'Produtos',
};
