export const APP_URL = 'https://pacientenutri.com.br';
export const CHECKOUT_MONTHLY_URL = 'https://www.asaas.com/000/c/ufjxf9iqw8n414ay';
export const CHECKOUT_ANNUAL_URL = 'https://www.asaas.com/000/c/ke0734296euml8he';
export const SUPPORT_EMAIL = 'nutrihealthplan@gmail.com';

export interface TourScreen {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  desktopImg: string;
  mobileImg: string;
  altDesktop: string;
  altMobile: string;
}

export const TOUR_SCREENS: TourScreen[] = [
  {
    id: 'diet',
    label: 'Montador de Dietas',
    shortLabel: 'Dietas',
    badge: 'TACO + Open Food Facts',
    title: 'Cardápios com macros calculados ao vivo',
    summary: 'Busque alimentos na tabela TACO ou base online, adicione substitutos e acompanhe calorias, proteínas, carboidratos, gorduras e fibras na hora.',
    highlights: [
      'Meta vs realizado com barras coloridas por macronutriente',
      'Substituições rápidas por alimento e porção caseira',
      'PDF limpo com sua logo e envio em 1 toque no WhatsApp',
    ],
    desktopImg: '/screenshots/desktop-diet.webp',
    mobileImg: '/screenshots/mobile-diet.webp',
    altDesktop: 'Montador de dietas NutriPlan Pro no computador com tabela TACO e cálculo de macros',
    altMobile: 'Montador de dietas NutriPlan Pro no celular mostrando plano alimentar de 5 refeições',
  },
  {
    id: 'dashboard',
    label: 'Painel Clínico',
    shortLabel: 'Painel',
    badge: 'Visão do dia',
    title: 'Consultas de hoje e métricas em 1 tela',
    summary: 'Abra o consultório sabendo exatamente quem atende hoje, quantos pacientes estão ativos e qual a distribuição de objetivos da sua carteira.',
    highlights: [
      'Botão direto de WhatsApp em cada paciente agendado',
      'Gráfico automático dos objetivos clínicos do consultório',
      'Acesso em 1 clique para Novo Paciente, Consulta ou Dieta',
    ],
    desktopImg: '/screenshots/desktop-dashboard.webp',
    mobileImg: '/screenshots/mobile-dashboard.webp',
    altDesktop: 'Dashboard NutriPlan Pro no desktop com consultas do dia e gráfico de objetivos',
    altMobile: 'Dashboard NutriPlan Pro no celular mostrando atendimentos e resumo clínico',
  },
  {
    id: 'anamnesis',
    label: 'Anamnese Clínica',
    shortLabel: 'Anamnese',
    badge: 'Prontuário estruturado',
    title: 'Anamnese completa pronta para imprimir em PDF',
    summary: 'Registre queixa principal, patologias, histórico familiar, medicamentos, sono, rotina de treinos, hábito intestinal, alergias e recordatório 24h em blocos organizados.',
    highlights: [
      'Blocos clínicos completos sem precisar de formulários soltos',
      'Fica vinculada ao prontuário e acessível no celular ou PC',
      'Exportação em PDF profissional com a logo da clínica',
    ],
    desktopImg: '/screenshots/desktop-anamnesis.webp',
    mobileImg: '/screenshots/mobile-anamnesis.webp',
    altDesktop: 'Formulário de Anamnese Clínica e Nutricional preenchido no NutriPlan Pro desktop',
    altMobile: 'Anamnese Clínica estruturada no celular pelo aplicativo NutriPlan Pro',
  },
  {
    id: 'anthropometry',
    label: 'Antropometria',
    shortLabel: 'Evolução',
    badge: 'Pollock 3, 7 e Bioimpedância',
    title: 'Gráficos de evolução que fidelizam o retorno',
    summary: 'Registre peso, IMC, dobras cutâneas, circunferências e % de gordura. O sistema gera curvas comparativas prontas para mostrar na consulta.',
    highlights: [
      'Cálculo automático de massa magra, massa gorda e IMC',
      'Histórico visual de peso, cintura, abdômen e % gordura',
      'Prontuário unificado com anamnese, dietas e suplementos',
    ],
    desktopImg: '/screenshots/desktop-anthropometry.webp',
    mobileImg: '/screenshots/mobile-anthropometry.webp',
    altDesktop: 'Avaliação antropométrica e gráficos de evolução corporal no NutriPlan Pro',
    altMobile: 'Avaliação antropométrica com cards de peso, IMC, gordura e gráfico de evolução no celular NutriPlan Pro',
  },
  {
    id: 'before_after',
    label: 'Antes & Depois',
    shortLabel: 'Antes x Depois',
    badge: 'Comparador visual',
    title: 'Compare fotos lado a lado com diferença de peso',
    summary: 'Organize fotos por ângulo (frente, perfil e costas), compare qualquer data lado a lado com cálculo automático de evolução e compressão leve em WebP.',
    highlights: [
      'Comparador lado a lado destacando a perda ou ganho em kg',
      'Filtros por ângulo (Frente, Perfil/Lado e Costas)',
      'Fotos salvas com otimização automática sem pesar o celular',
    ],
    desktopImg: '/screenshots/desktop-before-after.webp',
    mobileImg: '/screenshots/mobile-before-after.webp',
    altDesktop: 'Comparador fotográfico Antes e Depois lado a lado no NutriPlan Pro desktop',
    altMobile: 'Evolução fotográfica Antes e Depois com diferença de peso no celular NutriPlan Pro',
  },
  {
    id: 'supplements',
    label: 'Suplementação',
    shortLabel: 'Suplementos',
    badge: 'Prescrição + PDF',
    title: 'Prescreva suplementos e manipulados em segundos',
    summary: 'Monte protocolos de creatina, ômega-3, vitaminas, fitoterápicos e manipulados com dosagem, horário e orientações prontas para entrega.',
    highlights: [
      'Dosagem, horário e instruções organizados em cards claros',
      'Gere o PDF da prescrição com sua assinatura em 1 clique',
      'Calculadora de hidratação diária integrada ao módulo',
    ],
    desktopImg: '/screenshots/desktop-supplements.webp',
    mobileImg: '/screenshots/mobile-supplements.webp',
    altDesktop: 'Tela de prescrição de suplementos e fitoterápicos no NutriPlan Pro desktop',
    altMobile: 'Prescrição de suplementos no celular pelo aplicativo NutriPlan Pro',
  },
  {
    id: 'patients',
    label: 'Pacientes',
    shortLabel: 'Pacientes',
    badge: 'Ilimitados no Pro',
    title: 'Carteira organizada com filtros por objetivo',
    summary: 'Encontre qualquer prontuário por nome, telefone ou objetivo clínico (emagrecimento, hipertrofia, performance, gestação ou saúde clínica).',
    highlights: [
      'Busca instantânea com contato direto pelo WhatsApp',
      'Sem cobrança extra quando sua clínica cresce',
      'Prontuário sincronizado entre celular e notebook',
    ],
    desktopImg: '/screenshots/desktop-patients.webp',
    mobileImg: '/screenshots/mobile-patients.webp',
    altDesktop: 'Lista de pacientes e prontuários filtráveis no NutriPlan Pro desktop',
    altMobile: 'Lista de pacientes com filtros por objetivo no celular NutriPlan Pro',
  },
  {
    id: 'schedule',
    label: 'Agenda',
    shortLabel: 'Agenda',
    badge: 'Presencial + Online',
    title: 'Agenda visual com lembrete no WhatsApp',
    summary: 'Controle retornos, avaliações físicas e teleconsultas (com link do Google Meet) em um calendário limpo com status de confirmação.',
    highlights: [
      'Envie lembrete de consulta no WhatsApp com 1 toque',
      'Link direto de videoconferência para consultas online',
      'Notificações dos próximos atendimentos na barra superior',
    ],
    desktopImg: '/screenshots/desktop-schedule.webp',
    mobileImg: '/screenshots/mobile-schedule.webp',
    altDesktop: 'Agenda de consultas mensal e lista de atendimentos do dia no NutriPlan Pro',
    altMobile: 'Calendário de agenda de consultas no aplicativo mobile NutriPlan Pro',
  },
];

export interface CompetitorOption {
  id: 'dietbox' | 'webdiet' | 'nutrium';
  name: string;
  regularMonthly: number;
  promoNote: string;
  annualEquivalent: number;
}

export const COMPETITORS: CompetitorOption[] = [
  {
    id: 'dietbox',
    name: 'Dietbox',
    regularMonthly: 91.9,
    promoNote: 'Renovação mensal padrão ~R$ 91,90 (Premium até R$ 134,90)',
    annualEquivalent: 70.65,
  },
  {
    id: 'webdiet',
    name: 'WebDiet',
    regularMonthly: 94.9,
    promoNote: 'Renovação mensal padrão ~R$ 94,90 (Black até R$ 139,90)',
    annualEquivalent: 79.9,
  },
  {
    id: 'nutrium',
    name: 'Nutrium',
    regularMonthly: 49.0,
    promoNote: 'Mensal padrão na faixa de R$ 40 a R$ 52/mês',
    annualEquivalent: 29.0,
  },
];

export interface ComparisonRow {
  feature: string;
  nutriplan: string | boolean;
  dietbox: string | boolean;
  webdiet: string | boolean;
  nutrium: string | boolean;
  highlight?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Mensalidade padrão (sem salto no 4º mês)',
    nutriplan: 'R$ 29,90',
    dietbox: '~R$ 91,90 a 134,90',
    webdiet: '~R$ 94,90 a 139,90',
    nutrium: '~R$ 40 a 52',
    highlight: true,
  },
  {
    feature: 'Equivalente no plano anual',
    nutriplan: 'R$ 19,90/mês',
    dietbox: '~R$ 70,65+/mês',
    webdiet: '~R$ 79,90+/mês',
    nutrium: '~R$ 25 a 32/mês',
    highlight: true,
  },
  {
    feature: 'Pacientes e prontuários ilimitados',
    nutriplan: true,
    dietbox: true,
    webdiet: true,
    nutrium: true,
  },
  {
    feature: 'Tabela TACO + busca online em tempo real',
    nutriplan: true,
    dietbox: true,
    webdiet: true,
    nutrium: true,
  },
  {
    feature: 'Web + Android + iOS no mesmo banco',
    nutriplan: true,
    dietbox: true,
    webdiet: true,
    nutrium: true,
  },
  {
    feature: 'Sem travas de plano intermediário (tudo liberado no Pro)',
    nutriplan: true,
    dietbox: false,
    webdiet: false,
    nutrium: false,
  },
  {
    feature: '14 dias grátis sem pedir cartão de crédito',
    nutriplan: true,
    dietbox: 'Limitado',
    webdiet: 'Até 5 interações',
    nutrium: true,
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Funciona no celular e no computador ao mesmo tempo?',
    a: 'Sim. O NutriPlan Pro roda no navegador do computador (Windows e Mac) e no celular (Android e iPhone) conectado ao mesmo banco de dados na nuvem. Você pode cadastrar um paciente no consultório pelo celular e montar a dieta no notebook sem exportar nada.',
  },
  {
    q: 'O valor de R$ 19,90/mês ou R$ 29,90/mês aumenta depois de 3 meses?',
    a: 'Não. Diferente de plataformas que cobram valor promocional por 90 dias e sobem para mais de R$ 90/mês na renovação, o preço do NutriPlan Pro é transparente: R$ 29,90/mês no plano mensal ou R$ 238,80/ano (R$ 19,90/mês) no plano anual.',
  },
  {
    q: 'Preciso cadastrar cartão de crédito para testar grátis?',
    a: 'Não. Você cria sua conta em menos de 1 minuto e usa o sistema por 14 dias gratuitos (até 5 pacientes) sem informar dados bancários ou cartão. Só assina se fizer sentido para a sua rotina.',
  },
  {
    q: 'O que está incluso no Plano Pro?',
    a: 'Tudo sem bloqueio por categoria: pacientes ilimitados, anamnese clínica, avaliação antropométrica com gráficos (Pollock 3/7, Faulkner e Bioimpedância), calculadora energética (Mifflin, Harris-Benedict, Cunningham e Schofield), montador de dietas com tabela TACO + API, fotos Antes & Depois, suplementação, agenda e exportação em PDF com sua logo e assinatura.',
  },
  {
    q: 'Como envio o plano alimentar para o meu paciente?',
    a: 'Com um clique você gera o PDF profissional personalizado com a identidade visual e assinatura da sua clínica, pronto para imprimir ou enviar direto no WhatsApp do paciente.',
  },
  {
    q: 'Os prontuários e dados dos meus pacientes ficam seguros?',
    a: 'Sim. Todos os dados trafegam criptografados via HTTPS e ficam isolados por conta de nutricionista em banco de dados PostgreSQL na nuvem com Row-Level Security (RLS), seguindo boas práticas da LGPD.',
  },
];
