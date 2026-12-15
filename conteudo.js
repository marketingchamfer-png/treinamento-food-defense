/* =========================================================
   TREINAMENTO FOOD DEFENSE — CONTEÚDO
   Texto FINAL: transcrito sem alterações do arquivo
   "FG 01_POP 16_Food defense.pptx" (SGI Chamfer), 24 slides.
   index.html (treinamento) e roteiro.html leem este arquivo.

   Cada slide: titulo (opcional), html (texto do slide),
   imagem (opcional) e prompt da imagem.
   ========================================================= */

const ESTILO_IMAGEM =
  "Estilo: ilustração editorial corporativa, limpa, traço simples, " +
  "paleta azul-marinho (#003366), branco e cinza-claro, com um único detalhe em laranja (#F5A800). " +
  "Indústria de embalagens plásticas com máquinas injetoras. Pessoas com uniforme azul-marinho e touca. " +
  "REGRAS: a única embalagem que pode aparecer é o balde plástico branco redondo com tampa e alça fina " +
  "(usar foto do balde como referência); sem potes, copos ou caixas; sem catraca, leitor de crachá, " +
  "cartão de aproximação ou biometria; não mostrar a fachada da fábrica. " +
  "Formato horizontal 4:3, fundo claro, SEM nenhum texto, letra ou logotipo na imagem.";

const SLIDES = [
  {
    id: 1, tipo: "capa",
    titulo: "FOOD DEFENSE",
    html: `<p class="autor">RAFAELLA OLIVEIRA</p>`,
    imagem: "img/slide-01.jpg",
    prompt: "Dois colaboradores de uniforme azul-marinho e touca ao lado de uma máquina injetora de plástico, retirando baldes brancos com alça e empilhando-os em um palete; um escudo translúcido sutil envolve a cena.",
  },
  {
    id: 2, tipo: "conteudo",
    html: `<p class="frase">Food Defense são procedimentos adotados para prevenir atos maliciosos e de sabotagem com a intenção de prejudicar a empresa.</p>`,
    imagem: "img/slide-02.jpg",
    prompt: "Mão com luva protegendo, por cima da tampa, um balde branco com alça sobre uma bancada; ao fundo, uma sombra suspeita é barrada por um escudo.",
  },
  {
    id: 3, tipo: "conteudo",
    html: `<ul class="bul check">
      <li>Evitar adulterações intencionais</li>
      <li>Redução da vulnerabilidade e resiliência</li>
      <li>Aumentar o controle do acesso a materiais, processos, serviços e instalações, e da realização de exame periódico, oferecendo orientação para dissuadir, detectar e derrotar ataque(s) malicioso(s) no abastecimento de alimentos e bebidas.</li>
    </ul>`,
    imagem: "img/slide-03.jpg",
    prompt: "Três ícones em círculos: cadeado na frente de um balde com alça, lupa sobre uma planta baixa de galpão e porta fechada com chave.",
  },
  {
    id: 4, tipo: "conteudo",
    html: `<p class="frase caps">O PLANO DE DEFENSE ESTUDA AS AMEAÇAS</p>
      <p class="frase caps">E PLANEJA MITIGAÇÕES PARA CONTROLE DE AMEAÇAS SIGNIFICATIVAS</p>`,
    imagem: "img/slide-04.jpg",
    prompt: "Três colaboradores analisando uma planta baixa do galpão presa na parede, com pontos marcados em laranja.",
  },
  {
    id: 5, tipo: "destaque",
    html: `<p class="frase">Uma sabotagem ocorre quando há potencial para isso, a vontade é alta e o risco de ser pego é baixo</p>`,
  },
  {
    id: 6, tipo: "destaque",
    html: `<p class="frase caps">OS CRIMES RESULTAM DA COMBINAÇÃO DE OPORTUNIDADES, MOTIVAÇÃO E MEDIDAS INADEQUADAS DE CONTROLE</p>`,
  },
  {
    id: 7, tipo: "conteudo",
    html: `<div class="eq">
        <span class="t">Oportunidade</span><span class="op">+</span>
        <span class="t">Motivação</span><span class="op">−</span>
        <span class="t ctrl">Medida de controle</span>
      </div>
      <p class="frase">Ameaças: Resultado</p>`,
    imagem: "img/slide-05.jpg",
    prompt: "Balança de pratos: de um lado porta aberta e pessoa determinada; do outro, mais pesado, cadeado, chave e prancheta com checklist.",
  },
  {
    id: 8, tipo: "conteudo",
    titulo: "OPORTUNIDADE",
    html: `<ul class="bul">
        <li>Facilidades de acessos</li>
        <li>Poucos controles</li>
        <li>Reconhecimento do local</li>
      </ul>
      <p class="p">São oportunidades importantes para se considerar.</p>`,
    imagem: "img/slide-06.jpg",
    prompt: "Corredor interno com porta de área restrita entreaberta e ninguém por perto; pilhas de baldes brancos com alça em paletes ao lado.",
  },
  {
    id: 9, tipo: "conteudo",
    titulo: "MOTIVAÇÕES",
    html: `<ul class="bul">
        <li><b>Colaboradores:</b> Se houver algum grau de insatisfação.</li>
        <li><b>Fornecedores:</b> Quando há desvios na qualificação.</li>
        <li><b>Visitantes:</b> Questões políticas e ideológicas.</li>
      </ul>`,
    imagem: "img/slide-07.jpg",
    prompt: "Três pessoas com balões de pensamento vazios: colaborador uniformizado, motorista de fornecedor com prancheta e visitante de jaleco com crachá de visitante; injetoras ao fundo.",
  },
  {
    id: 10, tipo: "conteudo",
    titulo: "MEDIDAS DE CONTROLE",
    html: `<p class="p">Os controles específicos incluem:</p>
      <ul class="bul">
        <li>Controle de acesso</li>
        <li>Proteção das estruturas</li>
        <li>Qualificação dos fornecedores</li>
        <li>Clima organizacional</li>
        <li>Seleção de integridade dos empregados</li>
      </ul>`,
    imagem: "img/slide-08.jpg",
    prompt: "Portaria simples vista por dentro: porteiro atrás do balcão anota no livro de registro a entrada de um visitante, que recebe um crachá de visitante. Sem catraca nem leitor.",
  },
  {
    id: 11, tipo: "passos",
    titulo: "IMPLEMENTAÇÃO FOOD DEFENSE",
    passos: [
      "1. CARACTERIZAÇÃO INICIAL DA AMEAÇA",
      "2. AVALIAR A AMEAÇA",
      "3. INTRODUZIR ESTRATÉGIAS DE MITIGAÇÃO",
      "4.IMPLEMENTAR OS CONTROLES E REAVALIÁ-LOS PARA MELHORAR",
    ],
    imagem: "img/slide-09.jpg",
    prompt: "Escada de quatro degraus em estilo flat com os ícones: lupa, alerta, escudo e engrenagem com seta de melhoria contínua.",
  },
  {
    id: 12, tipo: "conteudo",
    titulo: "EQUIPE FOOD DEFENSE",
    html: `<ul class="bul sm">
        <li>Equipe de Food Defense - Formação</li>
        <li>Colaboradores com disponibilidade para participar</li>
        <li>Evitar substituições frequentes</li>
        <li>Coordenador indicado pela Alta Direção</li>
        <li>Poder de decisão deve ser atribuído à equipe</li>
        <li>Canais de comunicação estabelecidos: Se um funcionário tem alguma dúvida ou comentário relacionados ao programa de Food Defense, qual é o canal de comunicação:
          <ul class="sub"><li>Superior imediato?</li><li>Coordenador de Food Defense?</li><li>Membros da equipe?</li></ul>
        </li>
      </ul>`,
    imagem: "img/slide-10.jpg",
    prompt: "Equipe de cinco pessoas (qualidade, manutenção, RH, TI e líder) ao redor de uma mesa com documentos e um balde branco com alça; injetoras ao fundo.",
  },
  {
    id: 13, tipo: "conteudo",
    titulo: "EQUIPE FOOD DEFENSE - RESPONSABILIDADES",
    html: `<ul class="bul sm">
        <li>Assegurar que um plano eficaz de Food Defense está desenvolvido e implementado</li>
        <li>Determinar o nível de segurança física a ser adotado com base nas avaliações de ameaças e vulnerabilidades</li>
        <li>Assegurar que todos os procedimentos relacionados estão sendo seguidos</li>
        <li>Avaliar o desempenho do sistema de Food Defense (inspeções e auditorias)</li>
        <li>Experts externos podem ser necessários para auxiliar a equipe em aspectos específicos de segurança</li>
      </ul>`,
    imagem: "img/slide-11.jpg",
    prompt: "Colaboradora com prancheta inspecionando o estoque de baldes brancos com alça empilhados em paletes.",
  },
  {
    id: 14, tipo: "conteudo",
    titulo: "Avaliação de ameaça:",
    html: `<p class="p">1) A organização deve documentar, estabelecer e manter um procedimento documentado de avaliação das ameaças que:</p>
      <ul class="bul sm letras">
        <li>identifica potenciais ameaças,</li>
        <li>desenvolve medidas de controle e</li>
        <li>prioriza-os contra ameaças identificadas.</li>
      </ul>
      <p class="p">A fim de identificar as ameaças <b>a organização deve avaliar a susceptibilidade dos seus produtos</b> para potenciais atos de sabotagem, vandalismo e/ou terrorismo.</p>`,
    imagem: "img/slide-12.jpg",
    prompt: "Pasta de procedimentos aberta com checklist e carimbo de aprovado, ao lado de um balde branco com alça.",
  },
  {
    id: 15, tipo: "conteudo",
    html: `<p class="p"><b>2) Medidas de Controle</b><br>A organização deve implementar medidas de controle adequadas para reduzir ou eliminar as ameaças identificadas.</p>
      <p class="p"><b>3) Planos</b></p>
      <ul class="bul sm letras">
        <li>Todas as políticas, procedimentos e registros devem estar incluídos em um plano de <i>Food Defense</i> apoiado pelo sistema de gerenciamento de segurança de alimentos da organização e para todos os seus produtos.</li>
        <li>O plano deve cumprir com legislação aplicável.</li>
      </ul>`,
  },
  {
    id: 16, tipo: "conteudo",
    titulo: "Edificação e instalações",
    html: `<ul class="bul sm">
        <li>Cercas e portões - localização, altura, tipo e instalação</li>
        <li>Estacionamento de empregados e visitantes</li>
        <li>Iluminação externa e interna</li>
        <li>Circuito Fechado de Televisão (CFTV) – tipos de câmera, sistemas de registro e considerações quanto à localização</li>
        <li>Sistemas de detecção de intrusos</li>
        <li>Serviços de guarda</li>
        <li>Sistema de abastecimento de água</li>
        <li>Acesso a telhados</li>
        <li>Portas externas</li>
      </ul>`,
    imagem: "img/slide-13.jpg",
    prompt: "Ícones sem mostrar o prédio: portão com cadeado, poste de iluminação, porta externa trancada, caixa d'água com tampa trancada e escada do telhado com corrente.",
  },
  {
    id: 17, tipo: "conteudo",
    titulo: "Controle de Acesso",
    html: `<p class="p">Consideração deve ser feita aos tipos de controles de acesso (Princípio da Proporcionalidade) – avaliar custo X benefício</p>
      <ul class="bul sm">
        <li>Regras para visitantes</li>
        <li>Sinalizações de acesso restrito</li>
        <li>Acesso por chaves (controles: inventário, regras para duplicação)</li>
        <li>Cartões de acesso</li>
        <li>Códigos de acesso</li>
        <li>Cartões de aproximação</li>
        <li>Leitores biométricos</li>
        <li>Demissões</li>
      </ul>`,
    imagem: "img/slide-14.jpg",
    prompt: "Colaborador abrindo com chave comum a porta de uma área restrita (placa só com pictograma de mão); quadro de chaves fechado na parede. Sem leitor de crachá.",
  },
  {
    id: 18, tipo: "conteudo",
    titulo: "Segurança para Armazenamento e Transporte",
    html: `<ul class="bul xs">
        <li>Motoristas (controle de acesso, regras e locais específicos)</li>
        <li>Materiais recebidos (lacres, identificação e quantidades de acordo com documentação, sinais de adulteração de embalagens, desvios de temperatura – intencionais ou não).</li>
        <li>Estocagem de Produtos (quantidades, adulterações de embalagens, temperaturas, presença de pessoas ou materiais estranhos). Estoques granel.</li>
        <li>Sinais de vandalismo</li>
        <li>Armazenamento de produtos químicos (controle do acesso e uso, inventários, eliminação de produtos químicos desnecessários)</li>
        <li>Condições de veículos (condições, materiais estranhos, odores, lacres) – Formulário de Vistoria dos Veículos de Carregamento e Descarregamento</li>
      </ul>`,
    imagem: "img/slide-15.jpg",
    prompt: "Doca com caminhão baú aberto; colaborador confere o lacre com prancheta; paletes de baldes brancos com alça ao lado.",
  },
  {
    id: 19, tipo: "conteudo",
    titulo: "Segurança de Pessoal e Recursos Humanos",
    html: `<ul class="bul xs">
        <li>Seleção de novos empregados (históricos, antecedentes, referências de trabalhos anteriores)</li>
        <li>Avaliação de comportamentos agressivos no trabalho</li>
        <li>Controles de acesso</li>
        <li>Política de uniformes</li>
        <li>Políticas para armários e vestiários (incluindo inspeção periódica)</li>
        <li>Treinamento e conscientização básicos em Food Defense: compreensão do porque dos programas e estímulo a colaborar. Ex. notificação de pessoas estranhas nas áreas</li>
        <li>Avaliação de clima organizacional: indicador</li>
      </ul>`,
    imagem: "img/slide-16.jpg",
    prompt: "Sala de treinamento com colaboradores de uniforme e touca assistindo a uma apresentação de formas abstratas.",
  },
  {
    id: 20, tipo: "conteudo",
    titulo: "Relação com Fornecedores",
    html: `<ul class="bul xs">
        <li>Comunicação ao fornecedores sobre os requisitos relacionados a Food Defense como parte dos requisitos de fornecimento</li>
        <li>Postura positiva e cooperativa junto ao fornecedor com relação ao tema</li>
        <li>Auditorias: não impor regras muito específicas para as instalações do fornecedor. Estimular a implementação da avaliação de ameaças e vulnerabilidades e de medidas de controle de acordo com o princípio de proporcionalidade</li>
        <li>Requerimentos específicos podem ser adotados em alguns temas. Ex. transporte, lacração, identificação, rastreabilidade e outros pertinentes</li>
        <li>Terceiros que operam dentro da organização: controles de acesso, identificação e orientações gerais</li>
      </ul>`,
    imagem: "img/slide-17.jpg",
    prompt: "Aperto de mão entre colaborador e fornecedor no recebimento, com sacarias de resina plástica ao fundo.",
  },
  {
    id: 21, tipo: "conteudo",
    titulo: "Segurança Tecnologia da Informação",
    html: `<ul class="bul sm">
        <li>Procedimentos e regras documentados para segurança de Tecnologia de Informação;</li>
        <li>Acesso a informação também pode por em risco o produto. Ex. formulações, controles de processo, aumento do domínio e do conhecimento sobre o processo produtivo aumentando o potencial de sabotagens;</li>
        <li>Áreas com acesso a computadores ou servidores devem ser consideradas críticas (controle de acesso).</li>
        <li>A responsabilidade é de todos.</li>
        <li>Considerar a inclusão de pessoal de TI na Equipe de Food Defense.</li>
      </ul>`,
    imagem: "img/slide-18.jpg",
    prompt: "Computador do setor de produção com a tela bloqueada (cadeado); injetora de plástico ao fundo.",
  },
  {
    id: 22, tipo: "conteudo",
    titulo: "Rastreabilidade e Recall",
    html: `<ul class="bul sm">
        <li>Procedimento de rastreabilidade implementado e correlacionado com o programa de Food Defense, onde aplicável. Exemplos:</li>
        <li>No caso de sabotagens em processo é possível rastrear os operadores relacionados às diferentes etapas?</li>
        <li>Rastreabilidade de matérias-primas suspeitas</li>
        <li>Horários de processo X registros de acesso de pessoal X registros de câmera</li>
        <li>Lotes de produtos finais afetados para facilitar os processos de recolhimento e recall.</li>
      </ul>`,
    imagem: "img/slide-19.jpg",
    prompt: "Colaborador anotando na prancheta o lote da etiqueta de uma pilha de baldes com alça; acima, linha do tempo: matéria-prima, injetora, estoque e caminhão.",
  },
  {
    id: 23, tipo: "conteudo",
    titulo: "Gestão de Crises e Resposta a Emergências",
    html: `<p class="p">No caso de uma notificação de ameaça ou ataque:</p>
      <ul class="bul sm">
        <li>Como a organização gerencia a situação?</li>
        <li>Que ações imediatas são tomadas?</li>
        <li>Quem é notificado? Organismos regulamentares são envolvidos?</li>
      </ul>
      <p class="p">Sempre considerar os seguintes aspectos em um procedimento de gestão de crises:</p>
      <ul class="bul sm">
        <li>Coordenação</li>
        <li>Controle</li>
        <li>Comunicação</li>
      </ul>`,
    imagem: "img/slide-20.jpg",
    prompt: "Líder coordenando; um colaborador isola paletes de baldes com fita zebrada e outro fala ao telefone.",
  },
  {
    id: 24, tipo: "conteudo",
    titulo: "VERIFICAÇÃO DO PROGRAMA FOOD DEFENSE",
    html: `<ul class="bul check grande">
        <li><b>Auditoria Interna</b></li>
        <li><b>Auditoria Externa</b></li>
        <li><b>Melhoria Contínua do Programa</b></li>
      </ul>`,
    imagem: "img/slide-21.jpg",
    prompt: "Auditora com prancheta e colaborador caminhando entre injetoras de plástico, com seta circular de melhoria contínua acima.",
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
