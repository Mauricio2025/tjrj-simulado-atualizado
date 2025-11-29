export type Subject =
  | "Língua Portuguesa"
  | "Processo Civil"
  | "Processo Penal"
  | "Direito Constitucional"
  | "Direito Administrativo"
  | "Legislação TJRJ"
  | "Ética"
  | "Pessoas com Deficiência";

export interface Question {
  id: number;
  subject: Subject;
  topic: string;
  statement: string;
  options: string[];
  correctIndex: number;
  source: string;
}

// ======================================================================
// 25 QUESTÕES – BASEADAS NO EDITAL TJRJ (AUTORAIS)
// ======================================================================

export const questions: Question[] = [
  // Língua Portuguesa ---------------------------------------------------
  {
    id: 1,
    subject: "Língua Portuguesa",
    topic: "Interpretação de texto",
    statement:
      "Em um texto dissertativo-argumentativo, a tese corresponde, em regra, à:",
    options: [
      "Exposição de dados estatísticos sem análise.",
      "Opinião principal defendida pelo autor.",
      "Conclusão que retoma argumentos secundários.",
      "Introdução em que se apresentam apenas conceitos de dicionário."
    ],
    correctIndex: 1,
    source: "Autoral – Estrutura textual"
  },
  {
    id: 2,
    subject: "Língua Portuguesa",
    topic: "Coesão e conectores",
    statement:
      "Assinale a alternativa em que o conectivo está empregado com valor de conclusão:",
    options: [
      "Estudou pouco, mas obteve boa nota.",
      "Revisou o conteúdo, portanto melhorou o desempenho.",
      "Embora cansada, continuou realizando questões.",
      "Se estudar com regularidade, será aprovada."
    ],
    correctIndex: 1,
    source: "Autoral – Conectores conclusivos"
  },
  {
    id: 3,
    subject: "Língua Portuguesa",
    topic: "Crase",
    statement:
      "Assinale a frase em que o uso da crase está de acordo com a norma-padrão:",
    options: [
      "Chegaremos à cerca de quinze minutos.",
      "O servidor retornou à sua mesa rapidamente.",
      "Dirigiu-se à Secretaria do Tribunal.",
      "Foram à muitas audiências ontem."
    ],
    correctIndex: 2,
    source: "Autoral – Crase"
  },
  {
    id: 4,
    subject: "Língua Portuguesa",
    topic: "Concordância verbal",
    statement:
      "Assinale a alternativa em que a concordância verbal está CORRETA:",
    options: [
      "Fazem dois anos que ela estuda para o TJRJ.",
      "Houveram muitos recursos naquele processo.",
      "Existem, na pasta, um relatório e duas petições.",
      "Faltou vários documentos na petição inicial."
    ],
    correctIndex: 2,
    source: "Autoral – Concordância verbal"
  },

  // Processo Civil ------------------------------------------------------
  {
    id: 5,
    subject: "Processo Civil",
    topic: "Princípios",
    statement:
      "Pelo princípio da cooperação, previsto no CPC/2015, é correto afirmar que:",
    options: [
      "A condução do processo é tarefa exclusiva do juiz, sem deveres para as partes.",
      "Juiz e partes devem atuar em colaboração para se obter, em tempo razoável, decisão de mérito justa e efetiva.",
      "Cabe somente às partes evitar atos contrários à dignidade da justiça.",
      "O juiz não pode interferir na produção de provas, que é responsabilidade exclusiva do autor."
    ],
    correctIndex: 1,
    source: "Autoral – CPC/2015, princípios"
  },
  {
    id: 6,
    subject: "Processo Civil",
    topic: "Petição inicial",
    statement:
      "Constitui requisito da petição inicial, nos termos do CPC, dentre outros:",
    options: [
      "Apenas o nome das partes, dispensando o endereço.",
      "A indicação do juízo e a exposição do fato e dos fundamentos jurídicos do pedido.",
      "A juntada obrigatória de todas as provas documentais do réu.",
      "A assinatura do juiz e do autor."
    ],
    correctIndex: 1,
    source: "Autoral – Requisitos da petição inicial"
  },
  {
    id: 7,
    subject: "Processo Civil",
    topic: "Competência",
    statement:
      "A competência absoluta caracteriza-se por:",
    options: [
      "Poder ser modificada pela vontade das partes.",
      "Relacionar-se, em regra, à matéria e à função.",
      "Ser sempre territorial.",
      "Ser fixada exclusivamente pelo valor da causa."
    ],
    correctIndex: 1,
    source: "Autoral – Competência absoluta"
  },

  // Processo Penal ------------------------------------------------------
  {
    id: 8,
    subject: "Processo Penal",
    topic: "Inquérito policial",
    statement:
      "O inquérito policial, em regra, possui as seguintes características:",
    options: [
      "É oral, público e contraditório.",
      "É sigiloso, escrito e inquisitivo.",
      "É presidido pelo Ministério Público.",
      "Impede o oferecimento de denúncia sem sua conclusão."
    ],
    correctIndex: 1,
    source: "Autoral – CPP, inquérito policial"
  },
  {
    id: 9,
    subject: "Processo Penal",
    topic: "Ação penal",
    statement:
      "A ação penal pública incondicionada é aquela em que:",
    options: [
      "Depende de representação do ofendido.",
      "Depende de autorização do Ministro da Justiça.",
      "É promovida pelo Ministério Público, independentemente de manifestação da vítima.",
      "Pode ser proposta por qualquer cidadão."
    ],
    correctIndex: 2,
    source: "Autoral – Ação penal pública"
  },
  {
    id: 10,
    subject: "Processo Penal",
    topic: "Princípios",
    statement:
      "O princípio da presunção de inocência assegura que:",
    options: [
      "Ninguém será processado sem advogado particular.",
      "Ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.",
      "Nenhuma prisão cautelar será possível antes da sentença.",
      "Nenhuma prova testemunhal terá valor sem confissão do réu."
    ],
    correctIndex: 1,
    source: "Autoral – CF/88, presunção de inocência"
  },

  // Direito Constitucional ----------------------------------------------
  {
    id: 11,
    subject: "Direito Constitucional",
    topic: "Remédios constitucionais",
    statement:
      "O mandado de segurança é o remédio constitucional adequado para proteger:",
    options: [
      "Liberdade de locomoção, sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação.",
      "Direito líquido e certo, não amparado por habeas corpus nem por habeas data.",
      "Direito à obtenção de informações pessoais constantes de registros de entidades governamentais.",
      "Direito à indenização por dano moral."
    ],
    correctIndex: 1,
    source: "Autoral – Mandado de segurança"
  },
  {
    id: 12,
    subject: "Direito Constitucional",
    topic: "Organização do Estado",
    statement:
      "A forma de Estado adotada pela Constituição Federal de 1988 é:",
    options: [
      "Estado unitário centralizado.",
      "Confederação de Estados soberanos.",
      "Federação, com autonomia dos entes federativos.",
      "Monarquia federativa."
    ],
    correctIndex: 2,
    source: "Autoral – Forma de Estado brasileiro"
  },
  {
    id: 13,
    subject: "Direito Constitucional",
    topic: "Princípios da Administração Pública",
    statement:
      "Os princípios explícitos da Administração Pública previstos no art. 37 da CF podem ser resumidos pelo acrônimo:",
    options: [
      "LIPES: legalidade, impessoalidade, publicidade, eficiência e supremacia.",
      "LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência.",
      "LIMPE: liberdade, igualdade, moralidade, publicidade e eficiência.",
      "LIPME: legalidade, impessoalidade, probidade, moralidade e economicidade."
    ],
    correctIndex: 1,
    source: "Autoral – CF/88, art. 37"
  },

  // Direito Administrativo ----------------------------------------------
  {
    id: 14,
    subject: "Direito Administrativo",
    topic: "Atos administrativos",
    statement:
      "A presunção de legitimidade dos atos administrativos significa que:",
    options: [
      "Os atos administrativos nunca podem ser anulados.",
      "Os atos administrativos sempre são justos.",
      "Os atos administrativos são considerados válidos até prova em contrário.",
      "Os atos administrativos são irrevogáveis."
    ],
    correctIndex: 2,
    source: "Autoral – Atributos dos atos"
  },
  {
    id: 15,
    subject: "Direito Administrativo",
    topic: "Poder disciplinar",
    statement:
      "O poder disciplinar da Administração Pública relaciona-se a:",
    options: [
      "Aplicação de sanções a servidores e outras pessoas sujeitas à disciplina interna da Administração.",
      "Edição de leis pelo Poder Legislativo.",
      "Atuação do Ministério Público em ações civis públicas.",
      "Controle de constitucionalidade exercido pelos tribunais."
    ],
    correctIndex: 0,
    source: "Autoral – Poderes administrativos"
  },
  {
    id: 16,
    subject: "Direito Administrativo",
    topic: "Responsabilidade civil do Estado",
    statement:
      "Em regra, a responsabilidade civil do Estado por danos causados por seus agentes, nessa qualidade, é:",
    options: [
      "Subjetiva, exigindo prova de culpa do agente.",
      "Objetiva, bastando a comprovação do dano e do nexo causal.",
      "Inexistente, pois o Estado é imune a indenizações.",
      "Condicionada à confissão do agente público."
    ],
    correctIndex: 1,
    source: "Autoral – Responsabilidade civil do Estado"
  },

  // Legislação TJRJ -----------------------------------------------------
  {
    id: 17,
    subject: "Legislação TJRJ",
    topic: "Escolaridade do cargo",
    statement:
      "De acordo com o edital do TJRJ, o cargo de Técnico de Atividade Judiciária exige como escolaridade mínima:",
    options: [
      "Nível fundamental completo.",
      "Nível médio completo.",
      "Nível superior em Direito.",
      "Nível superior em qualquer área."
    ],
    correctIndex: 1,
    source: "Autoral – Edital TJRJ, requisitos"
  },
  {
    id: 18,
    subject: "Legislação TJRJ",
    topic: "Regime jurídico",
    statement:
      "Quanto ao regime jurídico dos servidores do TJRJ, é correto afirmar que:",
    options: [
      "Estão sujeitos exclusivamente à CLT.",
      "Submetem-se a regime estatutário próprio do Poder Judiciário estadual.",
      "Estão sujeitos a regime militar, pela relevância da função.",
      "Não necessitam de concurso público para ingresso."
    ],
    correctIndex: 1,
    source: "Autoral – Regime jurídico TJRJ"
  },
  {
    id: 19,
    subject: "Legislação TJRJ",
    topic: "Deveres funcionais",
    statement:
      "Constitui dever do servidor do TJRJ, dentre outros:",
    options: [
      "Utilizar informações sigilosas em benefício próprio.",
      "Zelar pela economia de material e pela conservação do patrimônio público.",
      "Ausentar-se do serviço sem comunicação.",
      "Recusar-se a cumprir ordens manifestamente legais."
    ],
    correctIndex: 1,
    source: "Autoral – Deveres do servidor"
  },

  // Ética ---------------------------------------------------------------
  {
    id: 20,
    subject: "Ética",
    topic: "Ética no serviço público",
    statement:
      "É conduta compatível com a ética e a moralidade administrativas:",
    options: [
      "Favorecer parentes na distribuição de processos.",
      "Utilizar a estrutura do órgão para fins particulares.",
      "Atuar com cortesia, respeito e urbanidade no atendimento ao cidadão.",
      "Ocultar informações de interesse coletivo para evitar reclamações."
    ],
    correctIndex: 2,
    source: "Autoral – Ética na Administração Pública"
  },
  {
    id: 21,
    subject: "Ética",
    topic: "Improbidade administrativa",
    statement:
      "A prática de ato de improbidade administrativa pelo agente público pode acarretar, dentre outras consequências:",
    options: [
      "Apenas advertência verbal, sem outras sanções.",
      "Suspensão dos direitos políticos, perda da função pública e ressarcimento ao erário, conforme o caso.",
      "Impossibilidade de responsabilização civil.",
      "Imunidade penal absoluta."
    ],
    correctIndex: 1,
    source: "Autoral – Lei de Improbidade"
  },
  {
    id: 22,
    subject: "Ética",
    topic: "Conflito de interesses",
    statement:
      "Configura conflito de interesses quando o agente público:",
    options: [
      "Desempenha função em dois órgãos públicos de forma lícita.",
      "Possui, ao mesmo tempo, dever de decidir e interesse privado que possa influenciar sua decisão.",
      "Cumpre integralmente a jornada de trabalho.",
      "Recusa vantagens indevidas oferecidas por particular."
    ],
    correctIndex: 1,
    source: "Autoral – Ética e conflito de interesses"
  },

  // Pessoas com Deficiência ---------------------------------------------
  {
    id: 23,
    subject: "Pessoas com Deficiência",
    topic: "Conceito",
    statement:
      "Nos termos da legislação brasileira, a pessoa com deficiência é aquela que tem impedimento de longo prazo que, em interação com barreiras, pode:",
    options: [
      "Apenas impedir a prática de atividades esportivas.",
      "Ser completamente eliminado por tratamento médico.",
      "Obstaculizar sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas.",
      "Impossibilitar qualquer forma de trabalho."
    ],
    correctIndex: 2,
    source: "Autoral – Conceito legal de pessoa com deficiência"
  },
  {
    id: 24,
    subject: "Pessoas com Deficiência",
    topic: "Acessibilidade",
    statement:
      "A acessibilidade, de acordo com a Lei 13.146/2015, refere-se à condição de:",
    options: [
      "Uso de espaços apenas por pessoas sem deficiência.",
      "Alcance, percepção e compreensão para utilização, com segurança e autonomia, de espaços, mobiliários, serviços e informações.",
      "Uso restrito de tecnologias assistivas.",
      "Desnecessidade de adaptações em prédios públicos."
    ],
    correctIndex: 1,
    source: "Autoral – Acessibilidade"
  },
  {
    id: 25,
    subject: "Pessoas com Deficiência",
    topic: "Atendimento prioritário",
    statement:
      "O atendimento prioritário à pessoa com deficiência inclui, entre outros, o direito a:",
    options: [
      "Atendimento apenas em hospitais públicos.",
      "Atendimento preferencial em repartições públicas e privadas que prestem serviços ao público.",
      "Atendimento prioritário somente para pessoas com deficiência visual.",
      "Atendimento prioritário apenas em situações emergenciais."
    ],
    correctIndex: 1,
    source: "Autoral – Atendimento prioritário"
  }
];
