/* =========================================================
   TREINAMENTO FOOD DEFENSE — CONTEÚDO
   Base: FG 01 / POP 16 – Food Defense (SGI Chamfer)
   Edite aqui os textos. index.html (treinamento) e
   roteiro.html (texto + prompts de imagem) leem este arquivo.

   Imagens: salve cada imagem gerada em img/ com o nome
   indicado em "imagem" (ex.: img/slide-02.jpg). Enquanto o
   arquivo não existir, o slide mostra um ícone no lugar.
   ========================================================= */

const ESTILO_IMAGEM =
  "Estilo: ilustração editorial corporativa, limpa e moderna, traço simples, " +
  "paleta azul-marinho (#003366), branco e cinza-claro, com um único detalhe em laranja (#F5A800). " +
  "Ambiente de fábrica de embalagens plásticas para alimentos (potes e baldes de PP). " +
  "Pessoas com uniforme, touca e crachá. Formato horizontal 4:3, fundo claro, " +
  "SEM nenhum texto, letra ou logotipo na imagem.";

const SLIDES = [
  {
    id: 1, tipo: "capa",
    kicker: "Treinamento SGI · POP 16",
    titulo: "Food Defense",
    subtitulo: "Defesa dos alimentos: como cada um de nós protege o produto, a empresa e o cliente contra atos intencionais.",
    imagem: "img/slide-01.jpg",
    prompt: "Cena ampla de uma linha de produção de potes plásticos brancos para alimentos, colaboradores de uniforme azul, touca e crachá trabalhando com atenção; um escudo de proteção sutil e translúcido envolve a linha, transmitindo segurança e cuidado.",
  },
  {
    id: 2, tipo: "frase",
    kicker: "O que é",
    titulo: "Food Defense",
    frase: "São os procedimentos adotados para prevenir atos maliciosos e de sabotagem feitos com a intenção de prejudicar a empresa.",
    nota: "A diferença para os outros programas é a palavra-chave: intenção. Aqui falamos de alguém que quer causar dano de propósito.",
    imagem: "img/slide-02.jpg",
    prompt: "Uma mão enluvada protegendo uma pilha de potes plásticos para alimentos, enquanto uma sombra suspeita ao fundo é barrada por um escudo; clima de proteção, não de medo.",
  },
  {
    id: 3, tipo: "lista",
    kicker: "Objetivos",
    titulo: "Para que serve o programa",
    itens: [
      ["Evitar adulterações intencionais", "Ninguém pode mexer no produto, na embalagem ou na matéria-prima com má intenção."],
      ["Reduzir vulnerabilidades e ganhar resiliência", "Achar os pontos fracos antes de alguém se aproveitar deles e reagir rápido se algo acontecer."],
      ["Controlar o acesso e verificar com frequência", "Controlar quem entra em materiais, processos, serviços e instalações para dissuadir, detectar e impedir ataques ao abastecimento de alimentos e bebidas."],
    ],
    imagem: "img/slide-03.jpg",
    prompt: "Três ícones grandes lado a lado em estilo flat: um cadeado sobre um pote plástico, uma lupa sobre uma planta de fábrica e uma catraca de acesso com crachá.",
  },
  {
    id: 4, tipo: "frase",
    kicker: "O plano de Food Defense",
    titulo: "Estudar e agir",
    frase: "O plano estuda as ameaças e planeja mitigações para controlar as ameaças significativas.",
    nota: "Primeiro entendemos o que pode acontecer; depois decidimos o que fazer para que não aconteça.",
    imagem: "img/slide-04.jpg",
    prompt: "Equipe de três pessoas em uma sala de reunião da fábrica analisando um mapa da planta industrial pendurado na parede, com marcações de pontos críticos.",
  },
  {
    id: 5, tipo: "equacao",
    kicker: "Como uma sabotagem acontece",
    titulo: "A fórmula da ameaça",
    frase: "Uma sabotagem ocorre quando há potencial para isso, a vontade é alta e o risco de ser pego é baixo.",
    termos: ["Oportunidade", "Motivação", "Medidas de controle"],
    resultado: "Ameaça",
    nota: "Os crimes resultam da combinação de oportunidade, motivação e medidas inadequadas de controle. Quando o controle é forte, a ameaça diminui.",
    imagem: "img/slide-05.jpg",
    prompt: "Ilustração conceitual de uma balança: de um lado uma porta aberta e uma pessoa determinada (oportunidade e motivação), do outro um cadeado, uma câmera e um crachá (controle) pesando mais.",
  },
  {
    id: 6, tipo: "lista",
    kicker: "Fator 1",
    titulo: "Oportunidade",
    intro: "São situações que facilitam um ato malicioso e precisam ser consideradas:",
    itens: [
      ["Facilidade de acesso", "Portas abertas, áreas sem identificação, entrada sem registro."],
      ["Poucos controles", "Ninguém confere quem entrou, o que foi levado ou o que foi alterado."],
      ["Reconhecimento do local", "Quem conhece bem a rotina e os pontos cegos tem mais chance de agir sem ser visto."],
    ],
    imagem: "img/slide-06.jpg",
    prompt: "Corredor de uma fábrica com uma porta de acesso restrito entreaberta e sem ninguém por perto, iluminação um pouco mais fria, transmitindo vulnerabilidade.",
  },
  {
    id: 7, tipo: "cards",
    kicker: "Fator 2",
    titulo: "Motivações",
    cards: [
      ["Colaboradores", "Quando existe algum grau de insatisfação."],
      ["Fornecedores", "Quando há desvios na qualificação."],
      ["Visitantes", "Por questões políticas ou ideológicas."],
    ],
    imagem: "img/slide-07.jpg",
    prompt: "Três silhuetas lado a lado: um colaborador de uniforme, um motorista de fornecedor com prancheta e um visitante com crachá de visitante, cada um com um balão de pensamento vazio.",
  },
  {
    id: 8, tipo: "lista",
    kicker: "Fator 3",
    titulo: "Medidas de controle",
    intro: "Os controles específicos incluem:",
    itens: [
      ["Controle de acesso", "Quem pode entrar, onde e quando."],
      ["Proteção das estruturas", "Cercas, portões, portas, iluminação e câmeras."],
      ["Qualificação dos fornecedores", "Comprar só de quem atende aos nossos requisitos."],
      ["Clima organizacional", "Equipe ouvida e satisfeita reduz motivação para sabotagem."],
      ["Seleção e integridade dos empregados", "Contratação cuidadosa e acompanhamento."],
    ],
    imagem: "img/slide-08.jpg",
    prompt: "Portaria de fábrica moderna com catraca, leitor de crachá, câmera de segurança no alto e um vigilante cumprimentando um colaborador que entra.",
  },
  {
    id: 9, tipo: "passos",
    kicker: "Implementação",
    titulo: "Como o programa é implantado",
    passos: [
      ["Caracterizar", "Caracterização inicial da ameaça."],
      ["Avaliar", "Avaliar a ameaça: o que pode acontecer e com que gravidade."],
      ["Mitigar", "Introduzir estratégias de mitigação."],
      ["Implementar e reavaliar", "Implementar os controles e reavaliá-los para melhorar sempre."],
    ],
    imagem: "img/slide-09.jpg",
    prompt: "Escada de quatro degraus em estilo flat, cada degrau com um ícone: lupa, gráfico de alerta, escudo e engrenagem com seta circular de melhoria contínua.",
  },
  {
    id: 10, tipo: "lista",
    kicker: "Equipe Food Defense",
    titulo: "Quem cuida do programa",
    itens: [
      ["Formação da equipe", "Colaboradores com disponibilidade para participar, evitando substituições frequentes."],
      ["Coordenador", "Indicado pela Alta Direção."],
      ["Poder de decisão", "Deve ser atribuído à equipe."],
      ["Canais de comunicação", "Tem dúvida ou viu algo estranho? Fale com seu superior imediato, com o coordenador de Food Defense ou com um membro da equipe."],
    ],
    imagem: "img/slide-10.jpg",
    prompt: "Pequena equipe multidisciplinar de fábrica (qualidade, manutenção, RH, TI) em pé ao redor de uma mesa, um líder ao centro, clima colaborativo.",
  },
  {
    id: 11, tipo: "lista",
    kicker: "Equipe Food Defense",
    titulo: "Responsabilidades",
    itens: [
      ["Plano eficaz", "Assegurar que um plano de Food Defense está desenvolvido e implementado."],
      ["Nível de segurança", "Definir a segurança física com base nas avaliações de ameaças e vulnerabilidades."],
      ["Procedimentos", "Assegurar que todos os procedimentos relacionados estão sendo seguidos."],
      ["Desempenho", "Avaliar o sistema por meio de inspeções e auditorias."],
      ["Apoio externo", "Chamar especialistas externos para aspectos específicos de segurança, quando necessário."],
    ],
    imagem: "img/slide-11.jpg",
    prompt: "Colaboradora com prancheta fazendo inspeção em uma área de armazenamento de potes plásticos, marcando itens em um checklist.",
  },
  {
    id: 12, tipo: "cards",
    kicker: "O plano na prática",
    titulo: "Avaliar, controlar e documentar",
    cards: [
      ["1 · Avaliação de ameaça", "Procedimento documentado que identifica ameaças, desenvolve medidas de controle e as prioriza. A empresa avalia o quanto seus produtos estão sujeitos a sabotagem, vandalismo ou terrorismo."],
      ["2 · Medidas de controle", "Implementar controles adequados para reduzir ou eliminar as ameaças identificadas."],
      ["3 · Planos", "Políticas, procedimentos e registros ficam reunidos no plano de Food Defense, apoiado pelo sistema de gestão de segurança de alimentos e em conformidade com a legislação."],
    ],
    imagem: "img/slide-12.jpg",
    prompt: "Pasta de documentos aberta sobre uma mesa com procedimentos, um checklist e um carimbo de aprovado, ao lado de um pote plástico.",
  },
  {
    id: 13, tipo: "chips",
    kicker: "Área de controle",
    titulo: "Edificação e instalações",
    chips: [
      "Cercas e portões: localização, altura, tipo e instalação",
      "Estacionamento de empregados e visitantes",
      "Iluminação externa e interna",
      "CFTV: tipos de câmera, gravação e localização",
      "Sistemas de detecção de intrusos",
      "Serviços de guarda",
      "Sistema de abastecimento de água",
      "Acesso a telhados",
      "Portas externas",
    ],
    imagem: "img/slide-13.jpg",
    prompt: "Vista externa de uma fábrica de embalagens à noite, bem iluminada, com cerca, portão fechado, câmeras nas quinas do prédio e caixa d'água protegida.",
  },
  {
    id: 14, tipo: "chips",
    kicker: "Área de controle",
    titulo: "Controle de acesso",
    intro: "O tipo de controle segue o princípio da proporcionalidade: avaliar custo × benefício.",
    chips: [
      "Regras para visitantes",
      "Sinalização de acesso restrito",
      "Chaves com inventário e regra para cópias",
      "Cartões de acesso",
      "Códigos de acesso",
      "Cartões de aproximação",
      "Leitores biométricos",
      "Bloqueio de acessos em demissões",
    ],
    imagem: "img/slide-14.jpg",
    prompt: "Colaborador aproximando o crachá de um leitor ao lado de uma porta com placa de acesso restrito (placa sem texto legível, só pictograma).",
  },
  {
    id: 15, tipo: "lista",
    kicker: "Área de controle",
    titulo: "Armazenamento e transporte",
    itens: [
      ["Motoristas", "Controle de acesso, regras e locais específicos."],
      ["Materiais recebidos", "Conferir lacres, identificação e quantidades com a documentação; sinais de adulteração na embalagem e desvios de temperatura."],
      ["Estocagem", "Quantidades, embalagens adulteradas, temperaturas, pessoas ou materiais estranhos. Atenção aos estoques a granel."],
      ["Vandalismo e químicos", "Observar sinais de vandalismo. Produtos químicos com acesso e uso controlados, inventário e descarte do que não é necessário."],
      ["Veículos", "Condições, materiais estranhos, odores e lacres: Formulário de Vistoria dos Veículos de Carregamento e Descarregamento."],
    ],
    imagem: "img/slide-15.jpg",
    prompt: "Doca de carregamento com um caminhão baú aberto, colaborador conferindo o lacre da porta com uma prancheta, paletes de baldes plásticos ao lado.",
  },
  {
    id: 16, tipo: "lista",
    kicker: "Área de controle",
    titulo: "Pessoal e Recursos Humanos",
    itens: [
      ["Seleção", "Histórico, antecedentes e referências de trabalhos anteriores."],
      ["Comportamento", "Avaliação de comportamentos agressivos no trabalho."],
      ["Uniformes, armários e vestiários", "Política de uniformes e inspeção periódica de armários e vestiários."],
      ["Treinamento e conscientização", "Entender o porquê do programa e colaborar. Exemplo: avisar quando houver pessoas estranhas nas áreas."],
      ["Clima organizacional", "Acompanhado como indicador."],
    ],
    imagem: "img/slide-16.jpg",
    prompt: "Sala de treinamento da fábrica com colaboradores uniformizados assistindo a uma apresentação, ambiente acolhedor e atento.",
  },
  {
    id: 17, tipo: "lista",
    kicker: "Área de controle",
    titulo: "Relação com fornecedores",
    itens: [
      ["Comunicar requisitos", "Food Defense faz parte dos requisitos de fornecimento."],
      ["Parceria", "Postura positiva e cooperativa com o fornecedor sobre o tema."],
      ["Auditorias", "Estimular a avaliação de ameaças e controles no fornecedor, de forma proporcional, sem impor regras muito específicas."],
      ["Requisitos específicos", "Transporte, lacração, identificação e rastreabilidade, entre outros."],
      ["Terceiros dentro da empresa", "Controle de acesso, identificação e orientações gerais."],
    ],
    imagem: "img/slide-17.jpg",
    prompt: "Aperto de mão entre um representante da fábrica e um fornecedor na recepção de materiais, com sacarias de resina plástica ao fundo.",
  },
  {
    id: 18, tipo: "lista",
    kicker: "Área de controle",
    titulo: "Tecnologia da Informação",
    itens: [
      ["Regras documentadas", "Procedimentos de segurança da informação."],
      ["Informação também é risco", "Formulações, controles de processo e conhecimento do processo produtivo podem facilitar uma sabotagem."],
      ["Áreas críticas", "Locais com computadores ou servidores têm acesso controlado."],
      ["Responsabilidade de todos", "Não compartilhe senhas e bloqueie a tela ao sair. A equipe de TI pode fazer parte da Equipe de Food Defense."],
    ],
    imagem: "img/slide-18.jpg",
    prompt: "Computador de chão de fábrica com tela bloqueada e ícone de cadeado, ao lado de um painel de máquina injetora.",
  },
  {
    id: 19, tipo: "lista",
    kicker: "Área de controle",
    titulo: "Rastreabilidade e recall",
    intro: "A rastreabilidade conversa com o Food Defense. Em caso de sabotagem, é preciso responder:",
    itens: [
      ["Quem estava no processo?", "É possível rastrear os operadores de cada etapa?"],
      ["Matéria-prima suspeita", "Rastrear lotes de matéria-prima."],
      ["Cruzar registros", "Horário do processo × registro de acesso × imagens das câmeras."],
      ["Lotes afetados", "Identificar os lotes de produto final para facilitar o recolhimento (recall)."],
    ],
    imagem: "img/slide-19.jpg",
    prompt: "Etiqueta de lote em uma caixa de potes plásticos sendo lida por um leitor de código de barras, com linhas conectando a uma linha do tempo do processo.",
  },
  {
    id: 20, tipo: "cards",
    kicker: "Área de controle",
    titulo: "Gestão de crises e emergências",
    intro: "Diante de uma ameaça ou ataque: como a empresa gerencia a situação, que ações imediatas toma e quem é notificado, incluindo órgãos reguladores. Todo procedimento de crise considera:",
    cards: [
      ["Coordenação", "Quem lidera e quem faz o quê."],
      ["Controle", "Isolar, segregar e conter o problema."],
      ["Comunicação", "Avisar as pessoas certas, na hora certa."],
    ],
    imagem: "img/slide-20.jpg",
    prompt: "Sala de crise da fábrica com uma líder ao centro coordenando, um colaborador isolando paletes com fita de segregação e outro ao telefone.",
  },
  {
    id: 21, tipo: "cards",
    kicker: "Verificação",
    titulo: "Como sabemos que funciona",
    cards: [
      ["Auditoria interna", "A própria empresa verifica se o programa está sendo cumprido."],
      ["Auditoria externa", "Clientes e certificadoras avaliam o programa."],
      ["Melhoria contínua", "O que for encontrado vira ação para melhorar."],
    ],
    imagem: "img/slide-21.jpg",
    prompt: "Auditora com prancheta e colaborador caminhando pela fábrica verificando pontos, com uma seta circular de melhoria contínua em destaque.",
  },
  {
    id: 22, tipo: "atitudes",
    kicker: "No seu dia a dia",
    titulo: "O que depende de você",
    itens: [
      "Use sempre o crachá e não empreste seu acesso a ninguém.",
      "Não deixe portas, portões ou áreas restritas abertas.",
      "Viu alguém estranho ou sem identificação? Avise seu superior imediato.",
      "Desconfie de lacres rompidos ou embalagens violadas e comunique.",
      "Não compartilhe senhas nem informações do processo.",
      "Produtos químicos só no local certo, com controle.",
    ],
    imagem: "img/slide-22.jpg",
    prompt: "Colaborador de uniforme sorrindo e apontando para o próprio crachá, com pequenos ícones ao redor: porta fechada, olho atento, lacre, cadeado e balão de conversa.",
  },
];

/* ---------------- AVALIAÇÃO ----------------
   10 questões, 1 ponto cada. Aprovação: nota >= 8.
   "certa" = índice da alternativa correta (0 a 3).
   As alternativas são embaralhadas na tela.          */
const NOTA_MINIMA = 8;

const QUESTOES = [
  {
    p: "O que é Food Defense?",
    a: [
      "Procedimentos para prevenir atos maliciosos e de sabotagem feitos com a intenção de prejudicar a empresa.",
      "Um programa de limpeza das máquinas da produção.",
      "O controle de validade dos produtos no estoque.",
      "Um programa para reduzir o desperdício de matéria-prima.",
    ], certa: 0,
  },
  {
    p: "Segundo o treinamento, uma sabotagem tende a acontecer quando:",
    a: [
      "A produção está acelerada.",
      "Há potencial para isso, a vontade é alta e o risco de ser pego é baixo.",
      "O fornecedor atrasa a entrega.",
      "A fábrica está com o estoque cheio.",
    ], certa: 1,
  },
  {
    p: "Quais são os três fatores que, combinados, resultam em uma ameaça?",
    a: [
      "Preço, prazo e qualidade.",
      "Limpeza, organização e disciplina.",
      "Oportunidade, motivação e medidas de controle inadequadas.",
      "Clientes, fornecedores e transportadoras.",
    ], certa: 2,
  },
  {
    p: "Qual destes é um exemplo de OPORTUNIDADE para um ato malicioso?",
    a: [
      "Facilidade de acesso e poucos controles nas áreas.",
      "Treinamento frequente da equipe.",
      "Câmeras funcionando em todos os acessos.",
      "Fornecedores qualificados.",
    ], certa: 0,
  },
  {
    p: "Você vê uma pessoa sem crachá circulando na produção. O que deve fazer?",
    a: [
      "Ignorar, porque não é sua função.",
      "Esperar o fim do turno para comentar com um colega.",
      "Abordar a pessoa de forma agressiva.",
      "Comunicar imediatamente o superior imediato ou a Equipe de Food Defense.",
    ], certa: 3,
  },
  {
    p: "Qual das opções é uma MEDIDA DE CONTROLE do Food Defense?",
    a: [
      "Deixar as portas externas abertas para ventilar.",
      "Controle de acesso e qualificação dos fornecedores.",
      "Emprestar o crachá para um colega que esqueceu o dele.",
      "Guardar produtos químicos em qualquer local livre.",
    ], certa: 1,
  },
  {
    p: "Ao receber materiais e veículos, o que deve ser conferido?",
    a: [
      "Somente o nome do motorista.",
      "Apenas a cor da embalagem.",
      "Lacres, identificação, quantidades conforme a documentação e sinais de adulteração.",
      "Nada, o fornecedor já é de confiança.",
    ], certa: 2,
  },
  {
    p: "Sobre a segurança da informação, é correto afirmar:",
    a: [
      "Informações do processo, como formulações, também podem colocar o produto em risco, e a responsabilidade é de todos.",
      "Só a equipe de TI precisa se preocupar com senhas.",
      "Pode-se compartilhar a senha com colegas de confiança.",
      "Computadores da fábrica não precisam de controle de acesso.",
    ], certa: 0,
  },
  {
    p: "Para que serve a rastreabilidade dentro do Food Defense?",
    a: [
      "Para calcular o salário dos operadores.",
      "Para escolher a cor das embalagens.",
      "Para aumentar a velocidade das máquinas.",
      "Para identificar operadores, matérias-primas e lotes afetados e facilitar o recolhimento (recall).",
    ], certa: 3,
  },
  {
    p: "Em uma crise, um procedimento de gestão deve sempre considerar:",
    a: [
      "Silêncio, espera e improviso.",
      "Coordenação, controle e comunicação.",
      "Produção, vendas e marketing.",
      "Apenas avisar a imprensa.",
    ], certa: 1,
  },
];
