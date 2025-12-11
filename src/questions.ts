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
      "Em um texto dissertativo sobre a importância do Poder Judiciário para a democracia, o autor afirma que “a confiança social na Justiça é construída diariamente pela atuação ética e técnica de seus servidores”. A partir desse trecho, assinale a alternativa que melhor traduz a ideia central.",
    options: [
      "A confiança social depende apenas das decisões dos juízes, independentemente dos servidores.",
      "A legitimidade do Poder Judiciário é resultado da atuação cotidiana do conjunto de pessoas que nele trabalham.",
      "Os servidores são mais importantes que os magistrados na construção da confiança popular.",
      "A confiança social independe do comportamento dos agentes públicos.",
      "A democracia só existe se o Poder Judiciário for eleito diretamente pela população."
    ],
    correctIndex: 1,
    source: "Autoral – Interpretação de texto"
  },
  {
    id: 2,
    subject: "Língua Portuguesa",
    topic: "Conectores conclusivos",
    statement:
      "Assinale a alternativa em que o conectivo destacado expressa ideia de conclusão.",
    options: [
      "Estudou bastante, MAS não conseguiu a aprovação.",
      "A banca era difícil, PORTANTO a preparação precisava ser intensa.",
      "Gosta de Direito, PORQUE deseja estabilidade.",
      "Fará o simulado AINDA que esteja cansada.",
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
      "Dirigiu-se à Secretaria de Recursos Humanos sem demora.",
      "Entregou o relatório à cerca de vinte pessoas.",
      "O acesso à internet estava indisponível à todos."
    ],
    correctIndex: 1,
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
    topic: "Petição inicial – requisitos",
    statement:
      "De acordo com o Código de Processo Civil, a petição inicial deverá conter:",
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
    id: 6,
    subject: "Processo Civil",
    topic: "Prazos processuais",
    statement:
      "Conforme o CPC, os prazos processuais, salvo disposição em contrário, contam-se:",
    options: [
      "Em dias corridos, excluindo-se o dia do começo e incluindo-se o do vencimento.",
      "Em dias úteis, excluindo-se o dia do começo e incluindo-se o do vencimento.",
      "Sempre em meses, independentemente de previsão legal.",
      "Em dias úteis ou corridos, a critério do juiz, sem necessidade de previsão legal."
    ],
    correctIndex: 1,
    source: "Autoral – Contagem de prazos"
  },
  {
    id: 7,
    subject: "Processo Civil",
    topic: "Competência",
    statement:
      "A competência absoluta caracteriza-se por referir-se a matérias relacionadas:",
    options: [
      "Apenas ao valor da causa.",
      "Apenas ao território.",
      "À matéria, à pessoa ou à função.",
      "À escolha do autor."
    ],
    correctIndex: 2,
    source: "Autoral – Competência absoluta"
  },
  {
    id: 8,
    subject: "Processo Civil",
    topic: "Recursos",
    statement:
      "De acordo com o CPC, o recurso cabível contra sentença proferida por juiz de primeiro grau é:",
    options: [
      "Recurso especial.",
      "Recurso extraordinário.",
      "Apelação.",
      "Embargos de divergência."
    ],
    correctIndex: 2,
    source: "Autoral – Recursos"
  },

  // Processo Penal ------------------------------------------------------
  {
    id: 9,
    subject: "Processo Penal",
    topic: "Princípios – contraditório e ampla defesa",
    statement:
      "No processo penal, o contraditório e a ampla defesa asseguram ao acusado:",
    options: [
      "Apenas o direito de falar ao final do processo.",
      "O direito de participar dos atos processuais e de se manifestar sobre as provas produzidas.",
      "A impossibilidade de ser condenado sem a presença de advogado particular.",
      "O direito de escolher o juiz que irá julgá-lo."
    ],
    correctIndex: 1,
    source: "Autoral – Contraditório e ampla defesa"
  },
  {
    id: 10,
    subject: "Processo Penal",
    topic: "Prisão em flagrante",
    statement:
      "De acordo com o CPP, a prisão em flagrante poderá ser efetuada:",
    options: [
      "Apenas pela autoridade policial.",
      "Por qualquer pessoa do povo, em caso de flagrante delito.",
      "Exclusivamente pelo Ministério Público.",
      "Somente mediante ordem judicial escrita."
    ],
    correctIndex: 1,
    source: "Autoral – Prisão em flagrante"
  },

  // Direito Constitucional ----------------------------------------------
  {
    id: 11,
    subject: "Direito Constitucional",
    topic: "Direitos fundamentais",
    statement:
      "A Constituição Federal de 1988 garante que ninguém será submetido a tortura nem a tratamento desumano ou degradante. Esse direito é classificado como:",
    options: [
      "Direito social.",
      "Direito de nacionalidade.",
      "Direito individual.",
      "Direito político."
    ],
    correctIndex: 2,
    source: "Autoral – Direitos fundamentais"
  },
  {
    id: 12,
    subject: "Direito Constitucional",
    topic: "Separação de poderes",
    statement:
      "A separação de poderes no Brasil, segundo a CF/88, tem por finalidade:",
    options: [
      "Concentrar o poder decisório no Poder Executivo.",
      "Evitar abusos por meio de freios e contrapesos entre os Poderes.",
      "Retirar o papel legislativo do Congresso Nacional.",
      "Garantir que o Judiciário atue subordinado ao Legislativo."
    ],
    correctIndex: 1,
    source: "Autoral – Separação de poderes"
  },
  {
    id: 13,
    subject: "Direito Constitucional",
    topic: "Controle de constitucionalidade",
    statement:
      "O controle concentrado de constitucionalidade, no âmbito federal, é realizado principalmente pelo:",
    options: [
      "Tribunal de Contas da União.",
      "Supremo Tribunal Federal.",
      "Superior Tribunal de Justiça.",
      "Conselho Nacional de Justiça."
    ],
    correctIndex: 1,
    source: "Autoral – Controle concentrado"
  },

  // Direito Administrativo ----------------------------------------------
  {
    id: 14,
    subject: "Direito Administrativo",
    topic: "Princípios da Administração Pública",
    statement:
      "O princípio da impessoalidade, previsto no art. 37 da CF/88, indica que:",
    options: [
      "A Administração deve agir visando ao interesse público, sem favorecimento pessoal.",
      "A Administração pode beneficiar parentes, desde que haja justificativa técnica.",
      "O agente público responde sempre de forma pessoal pelos atos do órgão.",
      "A publicidade dos atos administrativos deve ser restrita."
    ],
    correctIndex: 0,
    source: "Autoral – Princípio da impessoalidade"
  },
  {
    id: 15,
    subject: "Direito Administrativo",
    topic: "Atos administrativos – atributos",
    statement:
      "A presunção de legitimidade dos atos administrativos significa que:",
    options: [
      "Os atos administrativos não podem ser anulados.",
      "Os atos são considerados válidos até prova em contrário.",
      "Os atos administrativos sempre produzem efeitos retroativos.",
      "Os atos só podem ser questionados pelo próprio órgão que os editou."
    ],
    correctIndex: 1,
    source: "Autoral – Atributos dos atos administrativos"
  },
  {
    id: 16,
    subject: "Direito Administrativo",
    topic: "Serviços públicos",
    statement:
      "Concessão de serviço público é o contrato pelo qual a Administração:",
    options: [
      "Permite ao particular o uso privativo de bem público.",
      "Transfere a execução do serviço, por sua conta e risco, a um particular, por prazo determinado.",
      "Autoriza o particular a executar serviço em caráter precário e revogável a qualquer tempo.",
      "Transfere a propriedade do serviço ao particular."
    ],
    correctIndex: 1,
    source: "Autoral – Concessão de serviço público"
  },

  // Legislação TJRJ -----------------------------------------------------
  {
    id: 17,
    subject: "Legislação TJRJ",
    topic: "Organização judiciária",
    statement:
      "A organização e o funcionamento do Tribunal de Justiça do Estado do Rio de Janeiro são disciplinados, entre outros diplomas, por:",
    options: [
      "Constituição Federal apenas.",
      "Constituição Estadual e leis de organização judiciária.",
      "Código de Processo Civil exclusivamente.",
      "Lei de Responsabilidade Fiscal."
    ],
    correctIndex: 1,
    source: "Autoral – Organização do TJRJ"
  },
  {
    id: 18,
    subject: "Legislação TJRJ",
    topic: "Competência do TJRJ",
    statement:
      "Compete originariamente ao Tribunal de Justiça do Estado do Rio de Janeiro, dentre outras hipóteses:",
    options: [
      "Julgar contravenções penais em primeira instância.",
      "Processar e julgar o Governador do Estado nos crimes comuns.",
      "Legislar sobre matéria penal.",
      "Homologar sentenças estrangeiras."
    ],
    correctIndex: 1,
    source: "Autoral – Competência originária"
  },

  // Ética ---------------------------------------------------------------
  {
    id: 19,
    subject: "Ética",
    topic: "Código de Ética do Servidor Público",
    statement:
      "De acordo com princípios éticos aplicáveis ao serviço público, é correto afirmar que o servidor deve:",
    options: [
      "Atuar com neutralidade, ainda que isso signifique omitir irregularidades.",
      "Buscar vantagens pessoais sempre que possível.",
      "Zelar pela dignidade, decoro e boa-fé nas relações com o cidadão.",
      "Recusar qualquer forma de controle social sobre sua atuação."
    ],
    correctIndex: 2,
    source: "Autoral – Deveres éticos"
  },
  {
    id: 20,
    subject: "Ética",
    topic: "Moralidade administrativa",
    statement:
      "O princípio da moralidade administrativa exige que o agente público:",
    options: [
      "Atue apenas conforme a lei, sem considerar valores éticos.",
      "Observe padrões de honestidade, lealdade e boa-fé.",
      "Busque resultados, ainda que utilizando meios ilícitos.",
      "Seja sempre condescendente com atrasos e faltas de colegas."
    ],
    correctIndex: 1,
    source: "Autoral – Moralidade administrativa"
  },

  // Pessoas com Deficiência ---------------------------------------------
  {
    id: 21,
    subject: "Pessoas com Deficiência",
    topic: "Conceito de pessoa com deficiência",
    statement:
      "Segundo a Convenção sobre os Direitos das Pessoas com Deficiência, incorporada ao ordenamento brasileiro, considera-se pessoa com deficiência aquela que:",
    options: [
      "Apresenta qualquer doença crônica.",
      "Tem impedimentos de longo prazo de natureza física, mental, intelectual ou sensorial que, em interação com diversas barreiras, pode obstruir sua participação plena e efetiva na sociedade.",
      "Apresenta apenas impedimentos sensoriais temporários.",
      "Possui incapacidade permanente para o trabalho."
    ],
    correctIndex: 1,
    source: "Autoral – Conceito de pessoa com deficiência"
  },
  {
    id: 22,
    subject: "Pessoas com Deficiência",
    topic: "Acessibilidade",
    statement:
      "O dever de garantir acessibilidade nos órgãos públicos inclui, entre outros aspectos:",
    options: [
      "Apenas a instalação de rampas de acesso.",
      "Adaptação razoável de espaços, mobiliários, sistemas de comunicação e informação.",
      "Exclusivamente a reserva de vagas de estacionamento.",
      "Fornecimento de equipamentos apenas quando houver sobra orçamentária."
    ],
    correctIndex: 1,
    source: "Autoral – Acessibilidade"
  },
  {
    id: 23,
    subject: "Pessoas com Deficiência",
    topic: "Direitos fundamentais",
    statement:
      "A pessoa com deficiência tem garantido, em igualdade de oportunidades com as demais pessoas:",
    options: [
      "Apenas direito à saúde.",
      "Direito à educação, ao trabalho, à cultura, ao lazer, entre outros.",
      "Apenas direito à moradia e ao transporte.",
      "Direitos sociais, mas não direitos políticos."
    ],
    correctIndex: 1,
    source: "Autoral – Direitos da pessoa com deficiência"
  },
  {
    id: 24,
    subject: "Pessoas com Deficiência",
    topic: "Inclusão social",
    statement:
      "A inclusão da pessoa com deficiência no mercado de trabalho deve ser promovida, entre outros meios, por:",
    options: [
      "Reserva de percentual de cargos em empresas privadas e concursos públicos.",
      "Exclusão de pessoas com deficiência de atividades consideradas complexas.",
      "Criação de instituições segregadas para trabalho exclusivo de pessoas com deficiência.",
      "Dispensa de adaptações razoáveis, para evitar custos às empresas."
    ],
    correctIndex: 0,
    source: "Autoral – Inclusão no trabalho"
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
  },

  // ======================================================================
  // QUESTÕES DE LÍNGUA PORTUGUESA – SIMULADO ESPECIAL TJ-RJ (05/10/2025)
  // Adicionadas para o modo "Treino só de Português"
  // ======================================================================
  {
    id: 26,
    subject: "Língua Portuguesa",
    topic: "Interpretação de texto – linguagem e pensamento",
    statement:
      "Segundo o autor, o que possibilita à linguagem expressar até mesmo pensamentos totalmente novos?",
    options: [
      "O fato de que todo pensamento já existe previamente na mente humana.",
      "A analogia entre pensamento e sentença, na relação de todo e parte.",
      "A repetição de estruturas linguísticas já consagradas culturalmente.",
      "O uso de figuras de linguagem que ampliam o poder expressivo.",
      "A capacidade natural do ser humano de criar conceitos abstratos."
    ],
    correctIndex: 1,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q1"
  },
  {
    id: 27,
    subject: "Língua Portuguesa",
    topic: "Interpretação – período condicional",
    statement:
      "No trecho “Isso não seria possível se não pudéssemos distinguir no pensamento partes que correspondem a partes de uma sentença”, a condição para a impossibilidade está em",
    options: [
      "não haver analogia entre linguagem e pensamento.",
      "não existir pensamento sem representação.",
      "não distinguir as partes do pensamento e da sentença.",
      "não existir relação entre palavra e coisa.",
      "não haver clareza na comunicação humana."
    ],
    correctIndex: 2,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q2"
  },
  {
    id: 28,
    subject: "Língua Portuguesa",
    topic: "Leitura – linguagem figurada",
    statement:
      "Quando o autor afirma “É verdade que falamos figuradamente quando aplicamos ao pensamento a relação todo-parte”, ele reconhece que",
    options: [
      "a comparação entre pensamento e linguagem é apenas uma metáfora, sem validade.",
      "a metáfora pode ter imperfeições, mas é útil para compreender a relação.",
      "o pensamento é, de fato, dividido em partes objetivas como na gramática.",
      "o raciocínio figurado é superior ao raciocínio lógico.",
      "a linguagem não consegue representar o pensamento adequadamente."
    ],
    correctIndex: 1,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q3"
  },
  {
    id: 29,
    subject: "Língua Portuguesa",
    topic: "Interpretação – relação linguagem/pensamento",
    statement:
      "O trecho “a estrutura da sentença sirva como imagem da estrutura do pensamento” sugere que",
    options: [
      "a linguagem copia fielmente o pensamento.",
      "a relação entre pensamento e linguagem é de espelhamento funcional.",
      "a sentença cria o pensamento que depois será comunicado.",
      "o pensamento é construído a partir da gramática.",
      "não há relação entre sentença e pensamento."
    ],
    correctIndex: 1,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q4"
  },
  {
    id: 30,
    subject: "Língua Portuguesa",
    topic: "Leitura – função do enunciado introdutório",
    statement:
      "No início do texto, a expressão “É surpreendente o que a linguagem consegue fazer” tem a função de",
    options: [
      "apresentar a tese central do autor.",
      "introduzir uma metáfora poética.",
      "antecipar uma crítica negativa à linguagem.",
      "resumir a conclusão final.",
      "indicar um argumento de autoridade."
    ],
    correctIndex: 0,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q5"
  },
  {
    id: 31,
    subject: "Língua Portuguesa",
    topic: "Modalização – marcas de subjetividade",
    statement:
      "O uso de expressões como “é surpreendente” e “cabe aqui perguntar” revela que o texto",
    options: [
      "adota uma postura subjetiva, com marcas opinativas.",
      "se mantém neutro, sem envolvimento do autor.",
      "tem caráter instrucional, voltado a ensinar regras práticas.",
      "busca apenas relatar dados objetivos sobre o pensamento.",
      "se limita a descrever conceitos sem problematizá-los."
    ],
    correctIndex: 0,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q6"
  },
  {
    id: 32,
    subject: "Língua Portuguesa",
    topic: "Pontuação – uso da vírgula",
    statement:
      "Entre as frases a seguir, indique aquela que apresenta erro de pontuação no que diz respeito ao emprego da vírgula.",
    options: [
      "Ao chegar ao trabalho, Maria percebeu que havia esquecido a pasta em casa.",
      "Os resultados da pesquisa, foram divulgados pela equipe técnica na última reunião.",
      "Durante o inverno rigoroso, muitos animais procuram abrigo em locais mais quentes.",
      "É preciso cuidado, sobretudo, com a forma de comunicar más notícias à equipe.",
      "Se o candidato não apresentar os documentos exigidos, não poderá assumir o cargo."
    ],
    correctIndex: 1,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q7"
  },
  {
    id: 33,
    subject: "Língua Portuguesa",
    topic: "Morfologia – substantivo x adjetivo",
    statement:
      "Assinale a alternativa em que o termo ESTRANGEIRO pertence à classe do substantivo.",
    options: [
      "Os estrangeiros chegaram cedo ao porto, aguardando o desembarque da tripulação.",
      "Ele fala com um sotaque claramente estrangeiro, difícil de identificar.",
      "As mercadorias estrangeiras foram taxadas de maneira severa pelo governo.",
      "Entre os convidados, havia uma senhora estrangeira muito simpática.",
      "Sempre achei estranho esse ar estrangeiro presente em sua fala."
    ],
    correctIndex: 0,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q8"
  },
  {
    id: 34,
    subject: "Língua Portuguesa",
    topic: "Vícios de linguagem – pleonasmo vicioso",
    statement:
      "O pleonasmo vicioso caracteriza-se pela repetição desnecessária de palavras ou ideias, gerando redundância na comunicação. Assinale a frase em que ocorre esse vício de linguagem.",
    options: [
      "Voltou a repetir os mesmos argumentos já apresentados na reunião anterior.",
      "A empresa decidiu ampliar os investimentos em pesquisa e inovação tecnológica.",
      "A cada ano, cresce a preocupação com a preservação ambiental em áreas urbanas.",
      "Ele comprou um carro usado, mas em ótimo estado de conservação.",
      "Os atletas se prepararam intensamente para a competição internacional."
    ],
    correctIndex: 0,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q9"
  },
  {
    id: 35,
    subject: "Língua Portuguesa",
    topic: "Emprego de pronomes – colocação e repetição",
    statement:
      "Nas frases a seguir, há casos de inadequação no uso dos pronomes. Assinale a opção cuja construção está correta quanto ao emprego pronominal.",
    options: [
      "Esses documentos, precisamos analisá-los com bastante atenção.",
      "O segredo, ninguém contou ele para mim.",
      "As crianças, devemos proteger de qualquer perigo.",
      "O que você, você não deveria ter dito aquilo.",
      "O relatório, eles entregaram ele já revisado ontem à noite."
    ],
    correctIndex: 0,
    source:
      "Estratégia – Simulado Especial TJ-RJ 05/10/2025 – Língua Portuguesa – Q10"
  }
];
