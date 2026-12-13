export const brands = {
  contabilidade: {
    name:'Norte Contabilidade', color:'#154c43', paper:'#f7f8f1', font:'Georgia, serif',
    address:'Rua dos Cedros Altos, 182, sala 52 · Água Verde, Curitiba, PR',
    hours:'Segunda a sexta, das 8h30 às 18h', email:'oi@norte.example',
    links:[['Serviços','servicos'],['Como funciona','processo'],['Escritório','equipe']],
    cta:'Agendar uma conversa', title:'Qual é o momento da sua empresa?',
    options:['Abrir uma empresa','Trocar de contador','Organizar a rotina mensal','Assessoria contábil','Sair do MEI'],
    slots:['Segunda, 9h · por vídeo','Quarta, 14h · no escritório','Sexta, 11h · por vídeo'],
    faq:[
      ['Vocês atendem empresas de outras cidades?', 'Sim. Fazemos as reuniões por vídeo e reunimos os documentos do mês em uma pasta digital por empresa.'],
      ['Como é calculado o honorário mensal?', 'A proposta leva em conta a atividade, o volume de documentos e a quantidade de pessoas na folha. Você recebe o escopo por escrito antes de contratar.'],
      ['Posso mudar de contador durante o ano?', 'Planejamos a transição com você e combinamos com o escritório anterior a data de corte e a entrega dos arquivos.']
    ]
  },
  advocacia: {
    name:'Almeida & Prado', color:'#142433', paper:'#f8f5ee', font:'Georgia, serif',
    address:'Alameda dos Plátanos, 406, 8º andar · Batel, Curitiba, PR',
    hours:'Segunda a sexta, das 9h às 18h, com hora marcada', email:'recepcao@almeidaprado.example',
    cta:'Solicitar atendimento', title:'Converse com o escritório',
    options:['Empresarial','Imobiliário','Família e sucessões','Cível'],
    slots:['Terça, 10h · presencial','Quarta, 15h · por vídeo','Quinta, 11h · presencial'],
    faq:[
      ['Como funciona a primeira reunião?', 'Ouvimos o seu relato, organizamos a sequência dos fatos e identificamos quais documentos precisam ser analisados.'],
      ['É possível fazer a consulta por vídeo?', 'Sim. Ao marcar a reunião, escolha a opção por vídeo. A equipe combina o acesso de forma reservada.'],
      ['Preciso enviar documentos antes do contato?', 'Não. No primeiro contato, informe apenas a área de interesse. O escritório indicará o canal para compartilhar documentos.']
    ]
  },
  pizzaria: {
    name:'Forno da Vila', color:'#862e1b', paper:'#fff4de', font:'Georgia, serif',
    address:'Rua do Forno Velho, 73 · Santa Felicidade, Curitiba, PR',
    hours:'Terça a domingo, das 18h às 23h', email:'mesa@fornodavila.example',
    links:[['Cardápio','sabores'],['A casa','casa'],['Entrega','entrega']],
    cta:'Reservar mesa', title:'Uma mesa para quantos?',
    options:['2 pessoas','3 pessoas','4 pessoas','5 pessoas','6 pessoas'],
    slots:['Terça, 19h','Quinta, 20h','Sábado, 18h30','Domingo, 19h30'],
    faq:[
      ['Posso dividir a pizza em mais de dois sabores?', 'Na média e na grande, você pode escolher até quatro sabores. A pequena aceita dois. Cada sabor além do primeiro acrescenta R$ 5 ao pedido.'],
      ['Tem opção sem carne?', 'A Margherita, a Quatro Queijos e a Vegetariana são opções sem carne. A cozinha e o forno são compartilhados.'],
      ['Como retiro meu pedido?', 'Escolha a retirada no balcão ao finalizar e confira o horário no resumo do pedido. A entrada fica ao lado do salão.']
    ]
  },
  academia: {
    name:'PULSO.', color:'#141717', paper:'#f2f5ea',
    address:'Avenida do Movimento, 940 · Cabral, Curitiba, PR',
    hours:'Segunda a sexta, das 6h às 22h. Sábado, das 8h às 14h', email:'treino@pulso.example',
    cta:'Agendar aula experimental',title:'Escolha seu primeiro treino',
    options:['Musculação','Funcional','Mobilidade','Bike indoor'],
    slots:['Segunda, 7h','Terça, 12h','Quinta, 19h','Sábado, 10h'],
    faq:[
      ['Nunca treinei. Posso fazer uma aula experimental?', 'Sim. No primeiro treino, um professor apresenta a sala, conversa sobre seus objetivos e acompanha os exercícios.'],
      ['O que preciso levar?', 'Venha com roupa confortável, tênis e garrafa de água. Traga um cadeado se quiser usar um dos armários.'],
      ['Como reservo uma aula coletiva?', 'Confira a grade da semana e escolha a turma na recepção. As reservas abrem um dia antes de cada aula.']
    ]
  },
  papelaria: {
    name:'Folhinha',color:'#5834a9',paper:'#fff9ed',
    address:'Rua do Papel Colorido, 218 · Juvevê, Curitiba, PR',
    hours:'Segunda a sexta, das 9h às 19h. Sábado, das 9h às 14h',email:'loja@folhinha.example',
    links:[['Catálogo','catalogo'],['Lista escolar','escolar'],['A loja','loja']],
    cta:'Marcar atendimento',title:'Vamos montar sua lista?',
    options:['Lista escolar','Materiais para escritório','Kit para presente'],
    slots:['Segunda, 10h','Quarta, 16h','Sábado, 11h'],
    faq:[
      ['Posso levar a lista da escola?', 'Pode trazer a lista impressa ou no celular. Conferimos item por item e separamos alternativas de cor, marca e preço.'],
      ['Vocês embrulham para presente?', 'Sim. Escolha o papel e a fita no balcão. Incluímos um cartão em branco para o seu recado.'],
      ['Quanto tempo a lista fica reservada?', 'Guardamos os itens separados até o fim do próximo dia de funcionamento da loja.']
    ]
  },
  pneus: {
    name:'Vetor Pneus',color:'#18191b',paper:'#f5f5f3',
    address:'Avenida das Oficinas, 1250 · Portão, Curitiba, PR',
    hours:'Segunda a sexta, das 8h às 18h. Sábado, das 8h às 12h',email:'oficina@vetor.example',
    cta:'Agendar na oficina',title:'Escolha o serviço da sua visita',
    options:['Montagem de pneus','Balanceamento','Alinhamento','Avaliação das rodas'],
    slots:['Segunda, 8h30','Terça, 14h','Quinta, 16h','Sábado, 9h'],
    faq:[
      ['Os preços são por unidade?', 'Sim. O catálogo mostra o valor de cada pneu. A montagem e os demais serviços são orçados separadamente.'],
      ['Posso acompanhar a montagem?', 'Nossa sala de espera tem vista para os boxes. A equipe apresenta o orçamento antes de começar o serviço.'],
      ['Preciso marcar horário?', 'Também atendemos por ordem de chegada. Agendar permite reservar um box para a sua visita.']
    ]
  }
}
