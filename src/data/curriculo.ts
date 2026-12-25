// Conteúdo da página /curriculo — edite aqui para atualizar o currículo.
// O PDF do botão "Baixar PDF" é gerado na hora a partir destes mesmos dados,
// então qualquer mudança aqui já aparece na página E no PDF.

export const perfil = {
  nome: 'Nathália Verri',
  titulo: 'Marketing & Comunicação • Social Media • Estratégia de Conteúdo',
  email: 'contatonanathsday@gmail.com',
  linkedin: 'linkedin.com/in/nathaliaverri',
  site: 'https://nathaliaverri.inspira.dev.br',
};

export const resumo =
  'Estudante de Publicidade e Propaganda com formação técnica em Administração, atuando na interseção entre marketing, comercial e comunicação estratégica. Minha experiência reúne prospecção comercial, SDR, relacionamento com clientes, branding, redes sociais e produção de conteúdo, sempre com foco em crescimento de marcas e geração de oportunidades.';

export type ItemCurriculo = {
  empresa: string;
  cargo: string;
  periodo: string;
  descricao: string;
  /** id do projeto em data/projects.ts, se houver um case no portfólio */
  projetoId?: string;
};

export const experiencias: ItemCurriculo[] = [
  {
    empresa: 'Transfacil',
    cargo: 'Social Media',
    periodo: 'Jul 2025 — atual',
    descricao:
      'Responsável pela gestão de todas as redes sociais da empresa, incluindo o planejamento estratégico, a criação e execução do calendário editorial, além do acompanhamento e otimização dos conteúdos publicados.',
    projetoId: 'transfacil-social-media',
  },
  {
    empresa: 'Emive',
    cargo: 'Marketing',
    periodo: 'Jun 2023 — Ago 2024',
    descricao:
      'Responsável pela prospecção de leads (SDR), contato inicial com clientes, CRM, comunicação estratégica e nutrição de oportunidades comerciais.',
  },
  {
    empresa: 'Hidrau Máquinas',
    cargo: 'Assistente de Vendas',
    periodo: 'Mar 2022 — Nov 2022',
    descricao:
      'Atuação no setor comercial, entrada de pedidos, transferências de compradores, atendimento e suporte ao cliente.',
  },
  {
    empresa: 'Câmara Municipal de Belo Horizonte',
    cargo: 'Assistente Legislativa',
    periodo: 'Jan 2019 — Jun 2019',
    descricao:
      'Atividades administrativas, secretariado, organização de eventos, contato com afiliados e registros internos.',
  },
];

export const projetosEAtividades: ItemCurriculo[] = [
  {
    empresa: 'Imersão Criativa',
    cargo: 'Social Media · Projeto de extensão (Una Liberdade)',
    periodo: '2026 — atual',
    descricao:
      'Cuidado da rede social do projeto que mostra o que acontece no Circuito Liberdade, em BH: planejamento, criação de posts, acompanhamento de métricas e gestão do perfil.',
    projetoId: 'imersao-criativa',
  },
  {
    empresa: "Nanath's Day",
    cargo: 'Marca pessoal & Criação de conteúdo',
    periodo: '2024 — atual',
    descricao:
      'Estratégia de influência, curadoria visual e storytelling pessoal, transformando a rotina em conexão real com a comunidade.',
    projetoId: 'nanaths-day',
  },
  {
    empresa: 'Creators Club | Synergy.co',
    cargo: 'Embaixadora',
    periodo: '',
    descricao: 'Representação e engajamento da comunidade criativa.',
  },
];

export const formacao = [
  { curso: 'Publicidade e Propaganda', instituicao: 'UNA', periodo: '2025 — 2028' },
  { curso: 'Técnico em Administração', instituicao: 'Formação técnica em gestão e processos administrativos', periodo: '' },
];

export const idiomas = [{ idioma: 'Inglês', nivel: 'Intermediário — leitura, escrita e comunicação' }];

export const competencias = [
  'Marketing Digital',
  'Branding',
  'Social Media',
  'Criação de Conteúdo',
  'Copywriting',
  'Storytelling',
  'Planejamento de Conteúdo',
  'Estratégia Digital',
  'SDR',
];

export const ferramentas = ['Canva', 'CapCut', 'Meta Ads', 'Google Ads', 'CRM', 'Pacote Office'];
