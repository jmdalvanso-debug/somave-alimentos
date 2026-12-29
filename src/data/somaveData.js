export const BRAND = {
  name: 'SOMAVE ALIMENTOS',
  tagline: 'Especialista no abate de aves pesadas e o único abatedouro com 3 proteínas.',
  founded: 2008,
  website: 'https://www.somave.com.br/',
  instagram: 'https://www.instagram.com/somavealimentos/',
  youtube: 'https://www.youtube.com/@somavealimentos',
  facebook: 'https://www.facebook.com/somavealimentos',
  linkedin: 'https://www.linkedin.com/company/somave-alimentos/',
  phone: '(44) 3675-1014',
  sacPhone: '+55 (44) 99101-6422',
  email: 'contato@somave.com.br',
  sacEmail: 'sac@somave.com.br',
  address: 'Rodovia PR-082, Km 317 — Cidade Gaúcha, PR — Brasil'
};

export const THREE_PROTEINS = [
  {
    id: 'galinha',
    tag: 'Aves Pesadas • Carro-Chefe',
    name: 'Galinha',
    subtitle: 'Sabor de verdade e rendimento superior',
    description:
      'Referência nacional no abate especializado de aves pesadas. Carne mais saborosa e firme, ideal para ensopados, cozidos, receitas de família e indústria alimentícia.',
    packImage: '/images/somave/pack-galinha.png',
    highlights: ['Galinha Congelada', 'Meia Galinha', 'Filé de Peito & Coxas'],
    tone: 'orange'
  },
  {
    id: 'galo',
    tag: 'Aves Pesadas • Especialidade Exclusiva',
    name: 'Galo',
    subtitle: 'Tradição culinária e padrão exportação',
    description:
      'Um dos grandes diferenciais da Somave no Brasil: linha dedicada ao abate e padronização de galo congelado sob inspeção SIF e certificação Halal.',
    packImage: '/images/somave/pack-galo.png',
    highlights: ['Galo Congelado Inteiro', 'Certificação Halal', 'Padrão Exportação'],
    tone: 'navy'
  },
  {
    id: 'frango',
    tag: 'Praticidade no Dia a Dia',
    name: 'Frango',
    subtitle: 'Frescor, maciez e versatilidade',
    description:
      'Aves jovens selecionadas em versões congeladas e resfriadas, garantindo cortes nobres de alto giro para supermercados, açougues e cozinhas profissionais.',
    packImage: '/images/somave/pack-frango.png',
    highlights: ['Frango Congelado', 'Frango Resfriado', 'Cortes Nobres'],
    tone: 'red'
  }
];

export const OFFICIAL_LINES = [
  {
    id: 'galinha',
    title: 'Linha Galinha',
    src: '/images/somave/linha-galinha.jpg',
    conservation: 'Congelado (-12°C ou mais frio)',
    cert: 'SIF / Certificação Halal',
    channel: 'Varejo, Atacado & Exportação'
  },
  {
    id: 'frango',
    title: 'Linha Frango',
    src: '/images/somave/linha-frango.jpg',
    conservation: 'Resfriado e Congelado',
    cert: 'SIF / Boas Práticas (BPF)',
    channel: 'Supermercados & Food Service'
  },
  {
    id: 'mussarela',
    title: 'Lácteos & Mussarela',
    src: '/images/somave/linha-mussarela.png',
    conservation: 'Resfriado (1°C a 8°C)',
    cert: 'SIF / Marca Somave',
    channel: 'Varejo, Pizzarias & Padarias (150g, 300g e Peça)'
  },
  {
    id: 'embutidos',
    title: 'Embutidos & Calabresa',
    src: '/images/somave/linha-embutidos.jpg',
    conservation: 'Embalagem a Vácuo (2,5 kg)',
    cert: 'SIF 2751 / Selecionados',
    channel: 'Varejo, Pizzarias & Gastronomia'
  },
  {
    id: 'defumados',
    title: 'Linha Defumados',
    src: '/images/somave/linha-defumados.jpg',
    conservation: 'Resfriado / Embalagem a Vácuo',
    cert: 'SIF / Padrão Somave',
    channel: 'Varejo & Gastronomia'
  },
  {
    id: 'crisk',
    title: 'Linha Crisk (Empanados)',
    src: '/images/somave/linha-crisk.jpg',
    conservation: 'Congelado IQF',
    cert: 'SIF / Praticidade',
    channel: 'Autosserviço & Food Service'
  }
];

export const FEATURED_PACKS = [
  {
    name: 'Meia Galinha Congelada',
    category: 'Aves Pesadas',
    detail: 'Praticidade cortada ao meio com o sabor autêntico da galinha Somave.',
    image: '/images/somave/pack-meia-galinha.png'
  },
  {
    name: 'Filé de Peito de Galinha',
    category: 'Cortes Nobres',
    detail: 'Sabor marcante para ensopados, tortas, recheios e receitas tradicionais.',
    image: '/images/somave/pack-file-galinha.png'
  },
  {
    name: 'Coxas e Sobrecoxas de Galinha',
    category: 'Aves Pesadas',
    detail: 'Suculência e rendimento superior para cozidos e assados especiais.',
    image: '/images/somave/pack-coxa-galinha.png'
  },
  {
    name: 'Frango Resfriado Inteiro',
    category: 'Linha Frango',
    detail: 'Frescor garantido da granja para a sua mesa com controle rigoroso de frio.',
    image: '/images/somave/pack-frango-resfriado.png'
  },
  {
    name: 'Coração de Galinha (1 kg)',
    category: 'Miúdos Selecionados',
    detail: 'Limpeza minuciosa e congelamento rápido, perfeito para churrasco.',
    image: '/images/somave/pack-coracao.png'
  },
  {
    name: 'Moela de Galinha (1 kg)',
    category: 'Miúdos Selecionados',
    detail: 'Higienizada sob padrão SIF para preparos tradicionais e petiscos.',
    image: '/images/somave/pack-moela.png'
  }
];

export const SPECIALIZED_SERVICES = [
  {
    num: '01',
    title: 'Abate Especializado em Aves Pesadas',
    desc: 'Linhas industriais dedicadas ao processamento técnico de galinhas e galos com máxima preservação de sabor, higiene e padronização comercial.',
    specs: [
      'Controle térmico contínuo de 0°C a 4°C e túnel de congelamento rápido',
      'Padronização de calibres para indústria alimentícia, varejo e exportação',
      'Rastreabilidade integral por lote da granja ao destino final'
    ]
  },
  {
    num: '02',
    title: 'Operação Exclusiva com 3 Proteínas',
    desc: 'Única estrutura preparada para fornecer galinha, galo e frango sob o mesmo selo de qualidade, otimizando compras e logística de grandes clientes.',
    specs: [
      'Consolidação de carga mista para supermercados e distribuidores',
      'Continuidade de abastecimento o ano inteiro em escala industrial',
      'Embalagens varejo, food service e caixas master de exportação'
    ]
  },
  {
    num: '03',
    title: 'Certificação SIF, Halal & Exportação',
    desc: '100% das plantas sob Inspeção Federal (MAPA) e protocolos Halal, prontas para embarques internacionais para mais de 30 países.',
    specs: [
      'Auditorias sanitárias permanentes do Ministério da Agricultura (SIF)',
      'Abate Halal certificado conforme exigências culturais e religiosas',
      'Documentação e logística marítima/rodoviária para Ásia, Oriente Médio, África e Américas'
    ]
  },
  {
    num: '04',
    title: 'Integração, Nutrição & Laticínios',
    desc: 'Fábricas próprias de ração, parceria com centenas de produtores integrados e linha própria de lácteos com a Mussarela Somave.',
    specs: [
      'Fábrica de rações própria em Cidade Gaúcha (PR) com nutrição balanceada',
      'Unidades dedicadas a subprodutos sustentáveis e economia circular',
      'Linha de Lácteos Somave: Mussarela fatiada (150g / 300g) e peça inteira'
    ]
  }
];

export const DIFFERENTIALS = [
  {
    value: '3',
    suffix: '',
    label: 'Proteínas em uma só marca',
    detail: 'Único abatedouro com linha completa de Galinha, Galo e Frango.'
  },
  {
    value: '30',
    suffix: '+',
    label: 'Países Atendidos',
    detail: 'Qualidade tipo exportação levando Cidade Gaúcha (PR) para o mundo.'
  },
  {
    value: '1500',
    suffix: '+',
    label: 'Colaboradores Diretos',
    detail: 'Valorização do ser humano, ética, respeito e excelência.'
  },
  {
    value: '2008',
    suffix: '',
    label: 'Tradição & Evolução',
    detail: 'Crescimento contínuo com inspeção federal SIF em 100% das plantas.'
  }
];

export const YOUTUBE_VIDEOS = [
  {
    id: 'zeUx8chC5U0',
    tag: 'Institucional',
    title: 'Somave Alimentos — Do Campo à Mesa',
    duration: 'Filme Oficial',
    poster: '/images/somave/origens-campo.jpg',
    watchUrl: 'https://www.youtube.com/watch?v=zeUx8chC5U0',
    embedUrl: 'https://www.youtube.com/embed/zeUx8chC5U0?autoplay=1&rel=0'
  },
  {
    id: 'F0ou_A-Jy48',
    tag: 'Cozinha Somave',
    title: 'Receitas Especiais com Cortes Somave',
    duration: '40 min',
    poster: '/images/somave/hero-familia.jpg',
    watchUrl: 'https://www.youtube.com/watch?v=F0ou_A-Jy48',
    embedUrl: 'https://www.youtube.com/embed/F0ou_A-Jy48?autoplay=1&rel=0'
  },
  {
    id: 'avkVwtf8H38',
    tag: 'Aves Pesadas',
    title: 'Preparos Tradicionais & Sabor Autêntico',
    duration: '1h 30min',
    poster: '/images/somave/origens-familia.jpg',
    watchUrl: 'https://www.youtube.com/watch?v=avkVwtf8H38',
    embedUrl: 'https://www.youtube.com/embed/avkVwtf8H38?autoplay=1&rel=0'
  },
  {
    id: '5If3zLcQNpA',
    tag: 'Lácteos & Receitas',
    title: 'Combinações com Frango e Mussarela Somave',
    duration: '45 min',
    poster: '/images/somave/linha-mussarela.png',
    watchUrl: 'https://www.youtube.com/watch?v=5If3zLcQNpA',
    embedUrl: 'https://www.youtube.com/embed/5If3zLcQNpA?autoplay=1&rel=0'
  }
];
