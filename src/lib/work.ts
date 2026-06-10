/**
 * Work = cases narrativos.
 * Não case study tradicional. Vivência em camadas.
 */

/**
 * Figura visual dentro de um capítulo de case. Renderizada via componente
 * <CaseFigure> usando next/image com caption opcional.
 */
export type CaseFigure = {
  /** Caminho relativo a /public, ex: '/work/jovens-genios/01-foo.png' */
  src: string
  alt: string
  /** Legenda em mono pequeno abaixo da imagem. */
  caption?: string
  /** Dimensões em pixels. Default: 1600x900. */
  width?: number
  height?: number
  /** Tamanho máximo do container. Default 'full'. */
  size?: 'sm' | 'md' | 'lg' | 'full'
  /** Background do frame. 'paper' (sem moldura), 'paper-2' (moldura leve), 'dark' (pra prints dark mode). */
  background?: 'paper' | 'paper-2' | 'dark'
}

export type WorkLayerSubsection = {
  title: string
  paragraphs: string[]
  /** Figuras visuais que aparecem após os parágrafos da subsection. */
  figures?: CaseFigure[]
}

export type WorkLayer = {
  title: string
  /** Legacy single paragraph. Mantido pra compat — novos cases usam `paragraphs`. */
  body: string
  /** Múltiplos parágrafos do corpo principal. */
  paragraphs?: string[]
  /** Pull quote no meio do capítulo. */
  pullQuote?: string
  /** Subsections opcionais (H3 + parágrafos) após o corpo principal. */
  subsections?: WorkLayerSubsection[]
  /** Tempo de leitura formatado ("~2 min", "~4 min"). */
  readingTime?: string
  /** Figuras visuais após os parágrafos principais. */
  figures?: CaseFigure[]
}

export type WorkMetric = {
  label: string
  value: string
  qualitative?: boolean
  footnote?: string
}

export type Work = {
  slug: string
  company: string
  domain: string
  role: string
  period: string
  hue: string
  tagline: string
  homeHighlight?: string
  opening: string[]
  openingPullQuote?: string
  layers: WorkLayer[]
  metrics: WorkMetric[]
  closing: {
    body: string
    nextLabel: string
    nextHref: string
  }
  closingPullQuote?: string
  readingTime?: string
  status?: 'live' | 'wip' | 'draft'
}

export const works: Work[] = [
  {
    slug: 'jovens-genios',
    company: 'Jovens Gênios',
    domain: 'EdTech SaaS · B2B + B2Gov',
    role: 'Product Designer',
    period: 'Jul 2022 a Fev 2026',
    hue: '32 100% 58%',
    tagline:
      'A plataforma era mobile-first. Os 82% dos usuários estavam no desktop. Comecei por aí.',
    homeHighlight:
      'CSAT 30 → 90 em 90 dias. ~2M estudantes em 5K+ escolas. Design System próprio, 3 superfícies de IA, GenieX como produto novo.',
    readingTime: '13 a 15 min',
    opening: [
      'Cheguei na Jovens Gênios em julho de 2022 vindo de agência: muita variedade, pouca profundidade. Queria o oposto — um produto só, contínuo, com dado próprio pra defender decisão. A JG reconstruía o time de design do zero. O gestor anterior tinha saído, o time anterior também, e a área era vista internamente como fábrica de discovery de seis meses que não virava UI. Eu seria o terceiro designer de um time recém-formado, alocado na plataforma dos educadores — a mais problemática e a que mais ameaçava o negócio. A base era de 4 mil educadores ativos por semana atendendo cerca de 2 milhões de estudantes em mais de 5 mil escolas, em todos os estados, B2B e B2Gov (90% govtech, com o estado de SP e mais de 50 municípios).',
      'Os primeiros dias foram diagnóstico. Li a pesquisa que existia (quase nada acionável), entrevistei stakeholders, abri a plataforma tela por tela. O problema não era sutil: nada seguia padrão, a experiência desktop era uma versão tablet esticada, fluxos básicos quebravam. A suspeita confortável era "todo mundo acessa pelo celular", então fui ao time de dados antes de desenhar qualquer coisa. CSAT travado em 29% desde sempre. E 82% dos acessos vinham do desktop. A plataforma estava otimizada pro contexto errado da pessoa errada. Reconstruir desktop-first não foi escolha estética, foi o dado contrariando a suposição.',
      'O que veio depois foram os Relatórios Profundos de Aprendizagem ancorados na BNCC, com cinco níveis de drill-down; o framework HEART pra dar métrica própria ao design; três superfícies de IA (Assistente pro educador, Genie Bot pro aluno, AdaptAI como motor adaptativo); e a peça que mais me marcou, a infraestrutura de design completa — Global Design System v1.0 em Tailwind + ShadCN, Modelo de Arquivo padrão pro time inteiro, e Style Guide próprio do GenieX, a frente de ensino médio e ENEM que virou produto-filho sobre o mesmo framework. Tudo isso só foi possível porque a fundação foi reconstruída em 90 dias. Os quatro capítulos abaixo são as decisões que sobreviveram.',
    ],
    openingPullQuote:
      'Em três meses reconstruí a plataforma do zero, desktop-first, junto com a designer júnior que assumi como mentoria informal. O CSAT virou 90% e ficou. Os três anos seguintes foram camada sobre camada.',
    layers: [
      {
        title: 'A reconstrução em 90 dias',
        body: '',
        readingTime: '~2 min',
        figures: [
          {
            src: '/work/jovens-genios/01-plataforma-importacao-questoes.png',
            alt: 'Handoff Figma do fluxo de Importação de Questões da plataforma educador reconstruída, com spec de cada tela, anotações de comportamento e estados completos.',
            caption: 'Plataforma educador, fluxo de Importação de Questões, pós-reconstrução. Handoff completo com spec, estados e anotações.',
            width: 2730,
            height: 1407,
            background: 'paper-2',
          },
        ],
        paragraphs: [
          'O gestor queria dividir designers por plataforma. A designer que entrou um mês antes já tinha pegado a plataforma dos exploradores (a versão dos estudantes, gamificada, temática espacial), então sobrou o educador pra mim. Sorte: era o lado problemático e o que mais ameaçava o contrato. Sem educador convicto, rede pública e privada davam churn. O usuário mais difícil era também o de maior alavancagem.',
          'Mapeei todos os fluxos da plataforma antiga, consertei o que estava quebrado, montei persona em cima das poucas entrevistas estruturadas que existiam e completei o resto com conversa própria. Na primeira semana a empresa entrou no que internamente chamávamos de estado de guerrilha: a nova plataforma educador no ar em 90 dias, não negociável.',
          'Não era opinião, era diagnóstico visível em dez segundos. Bottom tab bar de celular renderizada num viewport de desktop. Item "Suporte" duplicado em duas posições do menu. Quatro botões "Duplicar" idênticos lado a lado na tela de desafio. Verde no header, marrom no banner, laranja no CTA, lilás no card — nenhum sistema de cor, só acúmulo. Ilustrações datadas de 2016. Um aluno com a tag "−300 pontos" exposta sem nenhum enquadramento pedagógico. Era um produto que tinha crescido por adição, nunca por decisão.',
          'Trabalhei com a designer júnior do time. No fim do ciclo dela na JG, ela me disse que, na prática, eu tinha sido o gestor. Foi minha primeira experiência de liderança técnica, não planejada. Em 90 dias entregamos a plataforma reconstruída, desktop-first, com fluxos refeitos, UI consistente, e padrões deliberados de hierarquia, microcopy e estado. O CSAT saiu de 29% pra mais de 90% e ficou ali. Daí em diante eu virei dono da plataforma — não no organograma, no fato.',
        ],
      },
      {
        title: 'Sistema de relatórios em cinco níveis',
        body: '',
        readingTime: '~4 min',
        paragraphs: [
          'Com a plataforma estável, comecei a visitar escolas pelo Brasil. O educador era o usuário mais arriscado pro negócio: se ele não enxergava valor, a rede inteira dava churn. O estudante engajava por padrão — a plataforma dele é gamificada, temática espacial, os exploradores. Quem decidia o destino do contrato era o educador e, na escala B2Gov, o gestor da rede e a secretaria de educação.',
          'A dor que se repetia nas entrevistas: os relatórios pedagógicos não respondiam pergunta nenhuma. Dado agregado, percentual genérico, gráfico bonito que ninguém usava pra decidir. O educador queria saber em qual habilidade da BNCC o aluno travou e em que ponto do processo. O gestor de rede queria comprovar pra secretaria que o investimento valia. A secretaria queria número defensável em audiência pública. Três perguntas, três personas — e uma estrutura de relatório que não atendia nenhuma.',
          'Entrevistei estudantes, educadores, gestores de rede (B2B e B2Gov) e stakeholders até CEO e CTO, e fui à engenharia descobrir o que dava pra puxar do banco. Estruturei tudo em três clusters — Visão Geral, Engajamento e Aprendizagem — com um hub de entrada que tornava a escolha explícita em vez de empilhar tudo numa tela. A regra que segui é a base de data viz: a pergunta determina o gráfico, não o contrário. Cada cluster tinha KPI próprio (não o mesmo número repetido em três caixas) e a viz adequada à tarefa — pie só pra distribuição de fases, onde há poucas fatias desiguais; bar pra contagem por habilidade, que é comparação de magnitude; tabela colorida ancorada nas habilidades da Base Nacional Comum Curricular (BNCC) e em Rubricas de Proficiência. Instrumentos pedagógicos formais, não categoria inventada pra parecer rigoroso.',
        ],
        pullQuote:
          'Toda métrica vinha com drill-down do agregado pro individual. O educador clicava num aluno e via o caminho dele aula a aula em cinco estágios: não enviado, enviando arquivo, autoavaliação, fazendo a tarefa, completou. Em vez de "ele tirou 7", o relatório respondia "ele travou na autoavaliação na semana passada".',
        subsections: [
          {
            title: 'Cinco níveis hierárquicos de drill-down',
            paragraphs: [
              'O sistema institucional desceu fundo. Não era "agregado vs individual", era uma hierarquia de cinco escalas encadeadas: Rede (B2Gov, município ou rede particular), Escolas dentro da rede, Turmas dentro da escola, Professores responsáveis pelas turmas, e Estudantes dentro das turmas.',
              'Cada nível abria pro de baixo. Uma secretaria entrava no Relatório de Rede e descia até um aluno específico em audiência pública sem trocar de ferramenta — progressive disclosure aplicado a uma cadeia inteira de decisão, não a uma única tela. O Relatório de Rede trazia um quadrant chart Aprendizagem × Engajamento que classificava as escolas em quatro zonas pedagógicas. Não é barra repetida: é classificação 2D que vira ação imediata ("essa escola é baixo engajamento, alto aprendizado — precisa de motivação, não de conteúdo").',
              'Cada termo pedagógico tinha um Glossário acessível dentro do próprio relatório, então o educador não-especialista em data viz não precisava decifrar "Rubrica de Proficiência" sozinho. É a Lei de Postel aplicada à leitura: generoso com quem chega sem repertório, conservador no que o relatório afirma.',
              'Antes dos Relatórios entrarem, implementei o framework HEART pra dar métrica própria ao design — porque não havia nenhuma. O CSAT, única métrica que tínhamos, virou o H (Happiness). Fiquei responsável por instrumentar os eventos no Amplitude, consumir Amplitude + Clarity + PostHog, montar o relatório semanal e apresentar pro estratégico e o tático: gestores de todas as áreas e diretoria. O Mapeamento de Eventos do Amplitude virou page padrão do nosso Modelo de Arquivo, então toda feature nova passou a entrar com analytics planejado antes do código, não como retrofit.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/02b-relatorio-institucional-redes.png',
                alt: 'Relatório Institucional no nível Rede, com KPIs, gráficos de área, tabela de classificação de escolas e o quadrant chart Aprendizagem × Engajamento.',
                caption: 'Relatório Institucional no nível Rede. KPIs próprios, drill-down até aluno individual, e quadrant chart Aprendizagem × Engajamento classificando escolas em quatro zonas pedagógicas.',
                width: 2048,
                height: 1511,
                background: 'paper-2',
              },
            ],
          },
          {
            title: 'O modelo virou padrão replicável',
            paragraphs: [
              'Cada tipo de atividade herdou a mesma arquitetura: Aula Invertida, Desafio, Tarefa, Avaliação, Liga das Estrelas (a feature gamificada de competição por temporada). Mesmo padrão — três clusters de leitura, Glossário acessível, Relatório do Estudante com drill-down. Eu não desenhei um relatório. Desenhei um sistema de relatórios que escalou de pedagogia formal a gamificação sem reinventar a roda a cada atividade. Os Relatórios Profundos de Aprendizagem entraram em produção em três iterações (MVP, atualização e versão final) e seguraram o churn do nosso maior cliente da época, a rede de São José dos Campos.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/02a-relatorio-alfabetizacao.png',
                alt: 'Relatório de Alfabetização em três versões: MVP inicial com cards de cor e gráficos básicos, atualização de componentes intermediária, e versão final em produção com pie chart, bar chart e tabela colorida de Proficiência por habilidades da BNCC.',
                caption: 'Relatório de Alfabetização, três iterações visíveis no mesmo arquivo: MVP, atualização e versão final em produção, ancorada nas habilidades da BNCC.',
                width: 3073,
                height: 4096,
                background: 'paper-2',
              },
            ],
          },
        ],
      },
      {
        title: 'Três superfícies de IA',
        body: '',
        readingTime: '~3 min',
        paragraphs: [
          'A JG construiu IA pedagógica em três superfícies durante minha passagem, e trabalhei nas três. Cada uma com um risco específico, uma decisão de UX própria, e um princípio comum por baixo.',
        ],
        pullQuote:
          'Três contextos, três riscos, três decisões de UX. Mesmo princípio: IA como apoio, nunca substituição. Guardrails duros — nunca decide pelo usuário, sempre permite descartar ou editar, sempre sinaliza o que é IA e o que é humano. Os 78% de engajamento dos educadores no Assistente foram consequência desse princípio, não acidente.',
        subsections: [
          {
            title: 'O Assistente de IA, educador, produto principal',
            paragraphs: [
              'A dor não era técnica, era humana. O educador perdia parte do fim de semana montando plano de aula — trabalho não remunerado, repetitivo, crítico. Construímos um copilot que apoia a montagem do plano via geração de artefato, usando a API do ChatGPT com prompt treinado pro caso específico de pedagogia na educação básica brasileira.',
              'O desafio técnico foi pequeno perto do desafio de confiança. O educador tinha medo real de ser substituído por IA — e razão pra ter, dado o que a imprensa noticiava na época. Co-desenhei a feature com pedagogos da própria empresa e educadores das redes parceiras. Três regras saíram dessas conversas, e viraram guardrails de produto: a IA nunca substitui o educador (apoio, nunca decisão final); a sugestão sempre pode ser descartada sem fricção (um clique, sem diálogo de confirmação); e a edição inline é primária (o artefato vem em campos editáveis, não num bloco de texto pra copiar e colar).',
              'O time comercial — internamente, o Educacional — foi central pra construir essa confiança. Iam às escolas demonstrar, ouviam objeção, voltavam com feedback que virava ajuste. No lançamento, a feature foi recebida com cartas de agradecimento de educadores que recuperaram parte do fim de semana. O engajamento médio bateu 78% entre quem tinha o feature liberado — consequência do princípio, não acidente.',
            ],
          },
          {
            title: 'O Genie Bot, chat conversacional do GenieX',
            paragraphs: [
              'O Genie Bot era o chat aberto do GenieX (a frente de ensino médio e ENEM, detalhada no próximo capítulo). O aluno tirava dúvida de matéria. O risco aqui era oposto ao do Assistente: o aluno podia usar pra colar resposta de prova ou simulado.',
              'A resposta foi guardrail desenhado na UI, não só no prompt. Nunca entrega resposta direta de questão ativa; sempre explica o raciocínio passo a passo; a conversa pode virar widget popup dentro de curso ou simulado sem tirar o aluno do contexto. Limites duros embutidos: botão de descarte sempre visível, sinalização clara de mensagem da IA versus mensagem humana, e uma tela de bloqueio com cor própria quando o aluno tenta forçar a resposta direta.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/03a-genie-bot-chat.png',
                alt: 'Genie Bot do GenieX em uso. Telas de chat em dark mode roxo com aluno fazendo perguntas, bot respondendo passo a passo, e tela de bloqueio em vermelho quando o aluno força resposta direta.',
                caption: 'Genie Bot, chat aluno-facing do GenieX. Resposta passo a passo, descarte sempre visível, tela de bloqueio vermelha quando o aluno tenta forçar resposta direta de prova.',
                width: 1641,
                height: 1262,
                background: 'dark',
              },
            ],
          },
          {
            title: 'O AdaptAI, motor adaptativo invisível',
            paragraphs: [
              'O AdaptAI era o cérebro adaptativo do GenieX. Sem interface própria, escolhia a próxima questão ou conteúdo pelo desempenho do aluno em tempo real. Aplicado em Simulados (estilo ENEM, escala 0 a 1000), Quiz pós-resumo e progressão de Cursos.',
              'O risco era de caixa-preta: o aluno não entende por que recebeu aquela questão. A decisão de UX foi tornar a escolha do modelo legível. Ao fim de cada bloco aparecia um card "Por que essa próxima questão?" com um texto curto baseado no desempenho anterior ("você acertou X, mas precisa revisar Y"). Transparência algorítmica como decisão de design, não como opcional — o usuário confia mais no sistema que mostra o próprio raciocínio.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/03b-resumos-quiz-adaptai.png',
                alt: 'Resumos e Quiz do GenieX com motor AdaptAI. Telas em dark mode roxo mostrando leitura de resumo com player de áudio TTS, navegação entre tópicos, e quiz pós-resumo com feedback verde para acerto e vermelho para erro.',
                caption: 'Resumos e Quiz do GenieX, adaptados pelo AdaptAI. Player de áudio TTS no resumo (acessibilidade + consumo passivo), quiz pós-resumo com feedback visceral instantâneo.',
                width: 1641,
                height: 1581,
                background: 'dark',
              },
            ],
          },
        ],
      },
      {
        title: 'Infraestrutura de design',
        body: '',
        readingTime: '~4 min',
        paragraphs: [
          'Eu vinha advogando por um Design System próprio desde o segundo ano. A bandeira verde veio no fim de 2024, e o que entregamos foi maior que uma biblioteca. Não bastou criar o DS — construímos infraestrutura de design: peças articuladas, cada uma sustentando uma camada diferente do trabalho do time.',
        ],
        subsections: [
          {
            title: 'Peça 1, Global Design System v1.0 (o sistema)',
            paragraphs: [
              'Nome oficial: Global Design System v1.0. Não "DS interno", não "sistema visual". Nome próprio, versionamento explícito, página de boas-vindas com onboarding escrito e audiência declarada: "designers, devs, PMs e POs encontram tudo que precisam para construir produtos consistentes, familiares e escaláveis".',
              'Base técnica em Tailwind + ShadCN, com tokens semânticos, variantes via cva e componentes acessíveis. Token semântico em vez de valor hardcoded foi a aposta que segurou tudo o que veio depois — três produtos com identidades diferentes sobre a mesma base só funcionam se a cor for `--primary`, não `#5b5fff`. A naming convention foi decisão sênior, não cópia do Material: cada variante categorizada em três dimensões com emoji-prefix pra escaneamento rápido na biblioteca do Figma — ⚙️ Type, 🚦 State, 📐 Size. Saiu de pensar a UX da própria biblioteca pra quem usa ela. Um Checkbox tem 24 variantes documentadas (3 types × 4 states × 2 sizes); um Button passa de 80 numa matriz. Não é volume gratuito, é cobertura real de estado.',
              'Foundations completas em seis sub-pages: Brand (32+ variantes de logo e 6 emojis customizados do mascote JG), Cores (light + dark mode lado a lado, escalas semânticas), Tipografia (200+ tokens em Display, Heading, Body, Label e Code), Espaçamento & Radius, Grid System e Modes.',
              'O ponto raro é o versionamento documentado dentro do próprio Figma: o GDS tem page de Changelog com um componente próprio, "Modelo Histórico". O designer registra cada mudança seguindo estrutura padronizada (lançamento, atualização, ajustes, descrição). DS versionado com infraestrutura própria de versionamento, não um changelog solto em outra ferramenta.',
              'Outro detalhe fora do óbvio: o GDS embute o próprio sistema de handoff — componentes Handoff Box, Checklist Handoff Box, Infos Handoff, Header Handoff. O designer descreve a feature dentro do Figma com componentes pensados pro engenheiro ler. O DS sustenta o workflow inteiro, não só a UI.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/04a-gds-welcome.png',
                alt: 'Página de boas-vindas do Global Design System v1.0 da Jovens Gênios. Documentação inicial declarando audiência (designers, devs, PMs, POs), stack (ShadCN + Tailwind) e atalhos pras seções Changelog, Amostra de Componentes, Foundations, Base de Componentes Shadcn, Base de Sistema e Utilitários.',
                caption: 'Global Design System v1.0, página de boas-vindas. Nome próprio, audiência declarada, stack documentada, onboarding escrito.',
                width: 1400,
                height: 1440,
                background: 'paper-2',
              },
              {
                src: '/work/jovens-genios/04b-gds-cores-light-dark.png',
                alt: 'Foundations Cores do GDS com Light Mode à esquerda e Dark Mode à direita, mostrando todas as escalas semânticas de cor lado a lado, com 17 famílias de cor e 14 stops cada.',
                caption: 'Foundations Cores, light + dark mode lado a lado. 17 famílias, ~14 stops cada, todas com token semântico mode-aware.',
                width: 3300,
                height: 2251,
                background: 'paper-2',
              },
              {
                src: '/work/jovens-genios/04c-gds-button-matrix.png',
                alt: 'Componente Button do GDS documentado em três zonas: Master à esquerda com descrição, Playground no centro mostrando Light e Dark mode, e matriz gigante à direita com mais de 80 variantes cobrindo todas combinações de size, type, state e tema.',
                caption: 'Componente Button do GDS. Master + Playground (light + dark) + matriz de mais de 80 variantes cobrindo todos os contextos de uso.',
                width: 4161,
                height: 3272,
                background: 'paper-2',
              },
            ],
          },
          {
            title: 'Peça 2, Modelo de Arquivo padrão (o processo)',
            paragraphs: [
              'Junto com o DS, criamos um template padrão pra todo arquivo de design novo do time: 23 pages pré-configuradas em três categorias. Engenharia (Handoff, Protótipo Navegável, Fluxograma, PRD, Assets, Tooltips, Mapeamento de Eventos Amplitude), Design (Protótipo das Telas, Telas, Wireframe, Changelog) e Utilitários (Playground, Componentes, Checklist UX, Benchmarks & Referências, Capa do Arquivo, Lixeira).',
              'O designer entrava no time, clonava o template, e em trinta segundos tinha o fluxo inteiro montado: onde entregar pra eng (Handoff), onde documentar requisito (o PRD vive ao lado do design, não em outra ferramenta), onde validar (a Checklist UX é page padrão antes do handoff, não opcional), onde planejar analytics (Mapeamento de Eventos). Processo desenhado como produto.',
              'O Modelo de Arquivo virou uso real em produção. O arquivo da Liga das Estrelas, por exemplo, segue exatamente essa estrutura (24 pages, com a page extra de Mapeamento de Eventos). Não era template bonito, era template usado.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/04d-modelo-arquivo-sumario.png',
                alt: 'Sumário do Modelo de Arquivo padrão usado em todos os arquivos de design da JG. Índice interativo dividido em três categorias com atalhos pra cada page: Engenharia (Handoff, Protótipo Navegável, Fluxograma, PRD, Assets, Tooltips), Design (Protótipo das Telas, Telas, Wireframe, Changelog) e Utilitários (Playground, Componentes, Checklist UX, Benchmarks, Capa do Arquivo, Lixeira).',
                caption: 'Sumário do Modelo de Arquivo padrão. Template clonado por todo designer novo que entrava no time, com 23 pages pré-configuradas em três categorias.',
                width: 1216,
                height: 1556,
                background: 'paper-2',
              },
            ],
          },
          {
            title: 'Peça 3, Handoff multi-produto (a escala entre marcas)',
            paragraphs: [
              'O ponto mais raro da infraestrutura. O template de Handoff tem cinco frames pré-configurados, cada um com a paleta de fundo de um produto da JG: verde Educador, roxo GenieX, vinho LMS, azul Admin e dark neutro.',
              'O designer escolhe pra qual produto vai entregar, e o handoff já vem na identidade visual certa. Cada frame mantém o mesmo sidebar de spec (Design Pronto, Contexto e Objetivo, Dev Mode) — estrutura idêntica, marca diferente.',
              'Reduz a fricção de troca de contexto entre produtos, padroniza a saída pro dev, e garante que ninguém esqueça em qual produto está mexendo. É Design Ops num nível que eu não vi em nenhum outro DS público.',
            ],
          },
          {
            title: 'Peça 4, Style Guide GenieX (a prova de framework)',
            paragraphs: [
              'O ponto que prova que o GDS é mais que biblioteca. Quando construímos o GenieX, a frente de ensino médio e ENEM que virou produto-filho, ele ganhou Style Guide próprio com a arquitetura espelhada do GDS: 43 pages, 22 componentes customizados, a mesma estrutura (Welcome, Changelog, Amostra de Componentes, Foundations, Base ShadCN customizada, Base de Sistema, Utilitários). Conteúdo diferente, padrão arquitetural idêntico.',
              'Identidade visual deliberadamente separada: logo GENIEX com símbolo ✦, paleta roxo (#5b5fff) com acento laranja, dark mode default (light documentado). Espelha o hábito da geração-alvo — adolescente preparando ENEM, acostumado com gaming e consumo digital dark.',
              'O GenieX cresceu pra produto enterprise de preparação completa, não "feature de IA" como eu imaginava. Mais de 12 features no sidebar: Página Inicial, Ligas, Listas, Cursos, Trilhas, Biblioteca, Cronograma, Genie Bot, Simulados, Redação, Meu Desempenho, Certificados, Teste Vocacional, Plano de Carreira. Vocação, planejamento, conteúdo, prática, avaliação, certificação.',
              'Três produtos, três identidades, a mesma arquitetura por baixo. Os tokens semânticos seguraram o que componentes hardcoded teriam quebrado na primeira troca de marca. Foi a prova de que o GDS não é um DS — é um framework pra criar DS.',
            ],
            figures: [
              {
                src: '/work/jovens-genios/04e-geniex-style-guide-sidebar.png',
                alt: 'Componente Sidebar do Style Guide do GenieX em dark mode roxo. Múltiplas variantes do sidebar lateral do produto mostrando wordmark GENIEX, lista de 12+ features, avatar do estudante no rodapé.',
                caption: 'Style Guide GenieX, componente Sidebar. Wordmark próprio, identidade roxo dark, 12+ features mapeadas. DS espelhado do GDS, conteúdo diferente.',
                width: 3597,
                height: 1923,
                background: 'dark',
              },
            ],
          },
          {
            title: 'Liderança técnica como consequência',
            paragraphs: [
              'Em 2025, com o DS rodando, o Modelo de Arquivo virado padrão, o GenieX nascendo como produto-filho e duas designers novas no time (uma pleno, uma júnior), o papel mudou. Virei a referência técnica do design pra elas: onboarding, review semanal, definição de padrão de Figma. Continuei desenhando — telas do GenieX, fluxos de migração das plataformas internas Admin e LMS, contribuição em componentes pra plataforma dos exploradores — mas com peso de mentor. Fui promovido duas vezes nos três anos e meio. Não carregava o título "Senior" oficialmente, mas a função era essa.',
            ],
          },
        ],
      },
    ],
    metrics: [
      {
        label: 'Velocidade de entregas',
        value: '+40%',
        footnote: 'Após implantação do GDS. Comparativo de ciclo médio de feature antes/depois.',
      },
      {
        label: 'CSAT da plataforma educador',
        value: '30% → 90%',
        footnote: 'Métrica oficial JG, base de 4.000 educadores ativos semanais. De 29% inicial pra mais de 90% consistentes em 90 dias.',
      },
      {
        label: 'Engajamento do Assistente de IA',
        value: '78%',
        footnote: 'Educadores com o feature liberado que usaram pelo menos uma vez por semana.',
      },
      {
        label: 'Aumento no aprendizado comprovado',
        value: '4,2x',
        footnote: 'Estudo interno comparativo ao longo de 12 meses entre estudantes usuários e não-usuários da plataforma.',
      },
    ],
    closing: {
      body: 'Saí em fevereiro de 2026 buscando novo contexto pra continuar evoluindo. O produto tinha consolidado, o time tava maduro, o GDS rodava, o GenieX estava no ar como produto independente. Sentia que o próximo capítulo do meu aprendizado tava em outro lugar. Em março, a Jovens Gênios anunciou uma rodada seed de R$ 11,8 milhões liderada pelo Fundo GovTech (cogerido pela KPTL e Cedro Capital), com participação da DOMO.VC, Criabiz Ventures e Rosey Ventures (Grupo Marista). Faber-Castell, Editora Edebê, Rede Salesiana e Fundação Bradesco, clientes históricos da plataforma, também investiram. A meta declarada é chegar a 10 milhões de estudantes até 2030. A próxima vivência foi em outro setor, CRM com IA. Outras dores, mesma curiosidade.',
      nextLabel: 'Sellbie →',
      nextHref: '/work/sellbie',
    },
    closingPullQuote:
      'A virada de chave de 2022, com a guerrilha de 90 dias e CSAT 30 a 90, foi a fundação que sustentou tudo que veio depois. Saí no meio do caminho, mas o caminho continua.',
    status: 'live',
  },

  {
    slug: 'sellbie',
    company: 'Sellbie',
    domain: 'CRM B2B · Marketing automation com IA',
    role: 'Product Designer',
    period: 'Jun 2024 a Mar 2025',
    hue: '210 100% 60%',
    tagline:
      'Redesenhei o CRM B2B que marcas como L’Occitane, Grand Cru e Ortobom usam pra rodar marketing de propensão por IA.',
    homeHighlight:
      'CRM B2B com IA de propensão pra L’Occitane, Grand Cru e Ortobom. Design System do zero + dashboards multicanal.',
    opening: [
      'Sellbie é CRM B2B com marketing automation multicanal (Email, WhatsApp, SMS) e IA de propensão de compra. Entrei pra liderar o redesign do produto e construir o Design System.',
      'Em nove meses redesenhei fluxos core, montei dashboards multicanal com drill-down por canal, e desenhei o copiloto que ajuda usuários a entender segmentação de propensão alta/média/baixa.',
    ],
    layers: [
      {
        title: 'Redesign do produto',
        body: 'Mapeei fluxos core, redesenhei do começo, validei com testes de usabilidade. Foco em reduzir inconsistências e acelerar ciclos operacionais.',
      },
      {
        title: 'Dashboard de propensão por IA',
        body: 'Classificação alta/média/baixa, histórico de evolução, drill-down por canal cobrindo receita, entregabilidade (DNS, ISPs, bounces, opt-outs) e engajamento.',
      },
      {
        title: 'Multicanal sem virar caos',
        body: 'Email + WhatsApp + SMS no mesmo painel. Como dar contexto sem perder densidade. Como deixar power user mover rápido sem perder novato.',
      },
      {
        title: 'Decisões que ficaram',
        body: 'O que veio do DS, o que veio do copiloto, e o que a gente aprendeu sobre desenhar produto que atende marca grande sem virar plataforma genérica.',
      },
    ],
    metrics: [
      { label: 'Redução de inconsistências visuais', value: 'após DS do zero', qualitative: true },
      { label: 'Aceleração de ciclos operacionais', value: 'validada qualitativamente', qualitative: true },
      { label: 'Validação por testes de usabilidade', value: 'em fluxos core', qualitative: true },
    ],
    closing: {
      body: 'Depois disso voltei a focar em playground próprio, produto pessoal, exploração técnica, e os experimentos que viraram este site.',
      nextLabel: 'Craft →',
      nextHref: '/craft',
    },
    status: 'wip',
  },
]

// Helpers de seleção de cases.
export function getPublishedWorks() {
  return works.filter((w) => w.status !== 'draft')
}

export function getWorkBySlug(slug: string) {
  return works.find((w) => w.slug === slug)
}
