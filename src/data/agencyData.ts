export type DemoSlug = "clinica-prime" | "horizon-imoveis" | "vertice-engenharia";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: "monitor" | "compass" | "layers";
}

export interface PortfolioProject {
  slug: DemoSlug;
  number: string;
  name: string;
  segment: string;
  description: string;
  paletteLabel: string;
  highlights: string[];
  accentHex: string;
  desktopImage: string;
  mobileImage: string;
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Metodologia", href: "#metodologia" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "desenvolvimento-de-sites",
    number: "01",
    title: "Desenvolvimento de Sites",
    description:
      "Desenvolvemos sites profissionais, modernos e responsivos, planejados para apresentar sua empresa, fortalecer sua credibilidade e facilitar a conexão com seus clientes.",
    deliverables: [
      "Sites institucionais",
      "Páginas de conversão",
      "Sites comerciais",
      "Experiências digitais personalizadas",
    ],
    icon: "monitor",
  },
  {
    id: "planejamento-estrategico",
    number: "02",
    title: "Planejamento Estratégico",
    description:
      "Analisamos oportunidades e desenvolvemos direcionamentos estratégicos para fortalecer o posicionamento e a presença digital da sua empresa.",
    deliverables: [
      "Diagnóstico digital",
      "Análise de concorrência",
      "Planejamento de comunicação",
      "Estratégias de posicionamento",
    ],
    icon: "compass",
  },
  {
    id: "criacao-de-conteudo",
    number: "03",
    title: "Criação de Conteúdo",
    description:
      "Desenvolvemos conteúdos visuais e estratégicos para construir uma comunicação consistente e fortalecer a identidade da sua marca.",
    deliverables: [
      "Criação visual para redes sociais",
      "Planejamento editorial",
      "Criação de publicações",
      "Organização visual de perfis",
    ],
    icon: "layers",
  },
];

export const MEDIA = {
  clinica: {
    hero: "https://images.pexels.com/photos/4269277/pexels-photo-4269277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    interior:
      "https://images.pexels.com/photos/5355920/pexels-photo-5355920.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    equipment:
      "https://images.pexels.com/photos/6629415/pexels-photo-6629415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    doctor1:
      "https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    doctor2:
      "https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    doctor3:
      "https://images.pexels.com/photos/40436465/pexels-photo-40436465.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  horizon: {
    hero: "https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    villa:
      "https://images.pexels.com/photos/41176331/pexels-photo-41176331.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    night:
      "https://images.pexels.com/photos/31737859/pexels-photo-31737859.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    living1:
      "https://images.pexels.com/photos/7546557/pexels-photo-7546557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    living2:
      "https://images.pexels.com/photos/7005457/pexels-photo-7005457.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    apartment:
      "https://images.pexels.com/photos/7214456/pexels-photo-7214456.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  vertice: {
    hero: "https://images.pexels.com/photos/20578678/pexels-photo-20578678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    tower:
      "https://images.pexels.com/photos/3074289/pexels-photo-3074289.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    facade:
      "https://images.pexels.com/photos/136206/pexels-photo-136206.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    bridge:
      "https://images.pexels.com/photos/7107980/pexels-photo-7107980.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    mono: "https://images.pexels.com/photos/20578677/pexels-photo-20578677.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "clinica-prime",
    number: "01",
    name: "Clínica Prime",
    segment: "Clínica odontológica de alto padrão",
    description:
      "Conceito digital desenhado para transmitir serenidade, precisão clínica e confiança. A estrutura valoriza especialidades, ambiente institucional e fluxo claro de solicitação de agendamento.",
    paletteLabel: "Branco, azul clínico e tons neutros",
    highlights: ["Página inicial", "Especialidades", "Apresentação", "Equipe ilustrativa", "Agendamento"],
    accentHex: "#1E4E79",
    desktopImage: MEDIA.clinica.hero,
    mobileImage: MEDIA.clinica.interior,
  },
  {
    slug: "horizon-imoveis",
    number: "02",
    name: "Horizon Imóveis",
    segment: "Imobiliária",
    description:
      "Experiência digital contemporânea e minimalista voltada à apresentação de imóveis de alto padrão, com curadoria visual limpa, filtros funcionais e leitura objetiva de informações ilustrativas.",
    paletteLabel: "Estética contemporânea, sofisticada e minimalista",
    highlights: ["Página inicial", "Imóveis em destaque", "Institucional", "Serviços", "Contato"],
    accentHex: "#23272B",
    desktopImage: MEDIA.horizon.hero,
    mobileImage: MEDIA.horizon.living2,
  },
  {
    slug: "vertice-engenharia",
    number: "03",
    name: "Vértice Engenharia",
    segment: "Engenharia e construção",
    description:
      "Proposta institucional corporativa construída sobre rigor geométrico e clareza técnica, destacando áreas de atuação, diretrizes de execução e portfólio de projetos conceituais.",
    paletteLabel: "Corporativa, elegante e moderna",
    highlights: ["Página inicial", "Institucional", "Serviços", "Projetos conceituais", "Contato"],
    accentHex: "#1F2D3D",
    desktopImage: MEDIA.vertice.hero,
    mobileImage: MEDIA.vertice.facade,
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: "01",
    title: "Entendimento",
    description: "Conhecemos sua empresa, seus objetivos e suas necessidades.",
    focus: "Escuta e diagnóstico",
  },
  {
    number: "02",
    title: "Planejamento",
    description: "Definimos a estratégia, a estrutura e a direção do projeto.",
    focus: "Arquitetura e direção",
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description: "Transformamos o planejamento em uma solução digital personalizada.",
    focus: "Criação e execução",
  },
  {
    number: "04",
    title: "Entrega",
    description: "Apresentamos o projeto finalizado e orientamos sua utilização.",
    focus: "Validação e suporte inicial",
  },
];

export const ABOUT_PRINCIPLES = [
  {
    code: "I",
    title: "Clareza estratégica",
    text: "Cada decisão visual e técnica responde a um objetivo real de posicionamento e comunicação.",
  },
  {
    code: "II",
    title: "Rigor estético",
    text: "Proporção, tipografia e coerência visual tratadas como extensão direta da credibilidade da marca.",
  },
  {
    code: "III",
    title: "Execução criteriosa",
    text: "Estruturas digitais pensadas para desempenho, leitura intuitiva e adaptação consistente a cada tela.",
  },
  {
    code: "IV",
    title: "Alinhamento à marca",
    text: "Soluções concebidas sob medida, respeitando a identidade, o segmento e o momento de cada empresa.",
  },
];
