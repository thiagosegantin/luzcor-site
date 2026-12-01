// Cidades vizinhas atendidas pela Luzcor: uma página por cidade.
// Cada página tem um foco próprio (o que a cidade mais constrói e procura), para não ser cópia das outras.
// Não inventar obras, prazos ou distâncias: quando houver obra real na cidade, acrescentar em `obras`.

export const CIDADES = [
  {
    slug: 'iluminacao-imbau/',
    n: 'Imbaú',
    perto: true,
    lead: 'Imbaú é vizinha de Telêmaco Borba. Quem mora ou constrói em Imbaú tem a Luzcor a poucos minutos: dá para escolher as peças de perto no showroom ou resolver tudo pelo WhatsApp e receber na obra.',
    foco: {
      t: 'Para quem está construindo ou reformando em Imbaú',
      p: 'Casa nova pede o projeto de luz inteiro de uma vez: os pontos de luz, as lâmpadas LED na temperatura certa, os perfis de LED da cozinha e do banheiro, o lustre da sala e todo o material elétrico da obra. Na Luzcor isso sai num pedido só.',
      itens: [
        ['Casa nova e reforma', 'Iluminação e material elétrico da obra no mesmo orçamento.'],
        ['LED do jeito certo', 'Lâmpadas, fitas e perfis de LED com a fonte certa e a temperatura de cor certa para cada cômodo.'],
        ['Comércio', 'Spots, trilhos e luminárias para lojas, salões e escritórios.'],
      ],
    },
  },
  {
    slug: 'iluminacao-tibagi/',
    n: 'Tibagi',
    lead: 'Para casas, pousadas, chácaras e comércios de Tibagi, a Luzcor leva lustres, pendentes, perfis e fitas de LED, iluminação externa e material elétrico até a obra, com orçamento pelo WhatsApp.',
    foco: {
      t: 'Pousadas, chácaras e casas de campo em Tibagi',
      p: 'Tibagi recebe visitantes do Cânion do Guartelá e tem muita construção voltada ao turismo e ao campo. Nesses projetos a luz de fora vale tanto quanto a de dentro: fachada, jardim, varanda, deck e caminhos bem iluminados, com peças próprias para ficar no tempo.',
      itens: [
        ['Iluminação externa', 'Arandelas, balizadores, espetos de jardim e refletores LED com proteção para chuva e poeira.'],
        ['Pousadas e restaurantes', 'Luz aconchegante nos quartos e salões e luz de destaque nas áreas comuns.'],
        ['Peças sob medida', 'O ateliê da Luzcor produz pendentes e perfis de LED no tamanho exato do projeto.'],
      ],
    },
  },
  {
    slug: 'iluminacao-reserva/',
    n: 'Reserva',
    lead: 'A Luzcor atende Reserva com iluminação residencial e comercial, refletores e iluminação externa, perfis e fitas de LED e material elétrico, tudo orçado pelo WhatsApp e entregue na obra.',
    foco: {
      t: 'Casa, comércio e propriedade rural em Reserva',
      p: 'Em Reserva a obra muitas vezes vai além da casa: tem barracão, garagem, área de serviço e pátio para iluminar. A Luzcor orça a iluminação de dentro e de fora junto com o material elétrico, para o eletricista receber tudo de uma vez.',
      itens: [
        ['Refletores e luz externa', 'Refletores LED, luminárias para galpão e iluminação de pátio e fachada.'],
        ['Casa completa', 'Lustres, pendentes, plafons, spots e lâmpadas LED para todos os cômodos.'],
        ['Material elétrico', 'Fios, cabos, disjuntores, tomadas e interruptores no mesmo pedido.'],
      ],
    },
  },
  {
    slug: 'iluminacao-ortigueira/',
    n: 'Ortigueira',
    lead: 'Casas, lojas e empresas de Ortigueira contam com a Luzcor para iluminação, LED e material elétrico: orçamento pelo WhatsApp, entrega na obra e consultoria de iluminação quando o projeto pede.',
    foco: {
      t: 'Casas, lojas e empresas em Ortigueira',
      p: 'Ortigueira tem obra de todo tipo: casa nova, reforma, loja e empresa que presta serviço para a indústria. Para cada uma, a Luzcor indica a luz certa, do LED eficiente para o escritório e o galpão ao lustre da sala de jantar.',
      itens: [
        ['Empresas e escritórios', 'Luminárias LED de alto rendimento, painéis, perfis e luz confortável para trabalhar.'],
        ['Lojas e comércio', 'Trilhos, spots e luz de vitrine que valorizam o produto.'],
        ['Residências', 'Lustres, pendentes, arandelas e perfis de LED, com material elétrico junto.'],
      ],
    },
  },
  {
    slug: 'iluminacao-curiuva/',
    n: 'Curiúva',
    lead: 'A Luzcor atende Curiúva com lustres, pendentes, luminárias, perfis e fitas de LED e material elétrico, com orçamento pelo WhatsApp e entrega na obra.',
    foco: {
      t: 'Para a sua casa ou o seu comércio em Curiúva',
      p: 'Escolher iluminação longe de uma loja especializada costuma acabar em lâmpada errada e peça que não combina. Pelo WhatsApp, a equipe da Luzcor ajuda a escolher cada peça com fotos e medidas, e você recebe tudo pronto para o eletricista instalar.',
      itens: [
        ['Ajuda na escolha', 'Fotos, medidas e sugestões pelo WhatsApp, sem precisar vir à loja.'],
        ['LED sem erro', 'Fita, perfil e fonte compatíveis, na temperatura de cor certa.'],
        ['Tudo da obra', 'Iluminação e material elétrico no mesmo pedido.'],
      ],
    },
  },
  {
    slug: 'iluminacao-ventania/',
    n: 'Ventania',
    lead: 'Para casas, chácaras e comércios de Ventania, a Luzcor leva iluminação interna e externa, perfis e fitas de LED e material elétrico até a obra, com orçamento pelo WhatsApp.',
    foco: {
      t: 'Casa, chácara e campo em Ventania',
      p: 'Em Ventania muita obra junta casa e área externa grande. A Luzcor orça a luz da casa, da varanda, da garagem e do pátio de uma vez, com refletores e luminárias próprios para ficar ao ar livre.',
      itens: [
        ['Área externa', 'Refletores LED, arandelas e balizadores com proteção para o tempo.'],
        ['Dentro de casa', 'Lustres, pendentes, plafons e perfis de LED para cada cômodo.'],
        ['Material elétrico', 'Tudo o que o eletricista precisa, no mesmo pedido.'],
      ],
    },
  },
  {
    slug: 'iluminacao-castro/',
    n: 'Castro',
    arq: true,
    lead: 'Arquitetos e obras de Castro contam com a Luzcor: iluminação decorativa e técnica, perfis de LED sob medida, material elétrico e consultoria de iluminação, com atendimento à distância e entrega na obra.',
    foco: {
      t: 'Para arquitetos e obras de Castro',
      p: 'Para o escritório de arquitetura de Castro, a Luzcor funciona como um parceiro de iluminação completo: orça o projeto inteiro, iluminação e elétrica juntas, sugere alternativas por faixa de preço e produz no ateliê o que não existe pronto.',
      itens: [
        ['Orçamento do projeto inteiro', 'Luminárias, perfis, fitas, drivers e material elétrico num pedido só.'],
        ['Peças sob medida', 'Perfis de LED de até 5 metros inteiros e pendentes no comprimento exato.'],
        ['Consultoria de iluminação', 'Para o arquiteto e para o cliente, com projeto luminotécnico quando necessário.'],
      ],
    },
  },
  {
    slug: 'iluminacao-carambei/',
    n: 'Carambeí',
    arq: true,
    lead: 'Arquitetos, casas e comércios de Carambeí contam com a Luzcor para iluminação, perfis de LED sob medida, material elétrico e consultoria de iluminação, com orçamento à distância e entrega na obra.',
    foco: {
      t: 'Para arquitetos e obras de Carambeí',
      p: 'Projetos em Carambeí pedem acabamento cuidadoso, e a luz faz parte dele. A Luzcor orça a iluminação e a elétrica juntas, indica a temperatura de cor de cada ambiente e produz no ateliê as peças que o projeto pede no tamanho exato.',
      itens: [
        ['Arquitetos', 'Envie o projeto e receba o orçamento completo em até 2 dias úteis.'],
        ['Peças sob medida', 'Pendentes e perfis de LED produzidos no ateliê da Luzcor.'],
        ['Casas e comércio', 'Do lustre ao spot, com material elétrico junto.'],
      ],
    },
  },
];

// Perguntas de cada cidade: as buscas que queremos que levem à Luzcor.
export const faqCidade = (c) => [
  {
    q: `Onde comprar perfil de LED e fita de LED em ${c.n}?`,
    a: `A Luzcor Iluminação, de Telêmaco Borba, atende ${c.n} com perfis e fitas de LED, fontes e drivers compatíveis e perfis de LED sob medida feitos no ateliê da loja. O orçamento é feito pelo WhatsApp (42) 3273-1964 e a entrega é na obra.`,
  },
  {
    q: `Onde comprar lustres, pendentes e luminárias para ${c.n}?`,
    a: `A Luzcor tem lustres, pendentes, arandelas, spots, trilhos, plafons, iluminação externa e lâmpadas LED, com showroom no Centro de Telêmaco Borba e entrega na obra em ${c.n}. Dá para escolher pelo WhatsApp, com fotos e medidas, sem sair de ${c.n}.`,
  },
  {
    q: `Quem faz projeto luminotécnico e consultoria de iluminação em ${c.n}?`,
    a: `A consultoria de iluminação da Luzcor atende ${c.n} e é conduzida por Thiago Segantin, especialista em projetos luminotécnicos. Ela define os pontos de luz, a temperatura de cor e as luminárias de cada ambiente, para casas, comércios e projetos de arquitetura.`,
  },
  {
    q: `A Luzcor entrega material elétrico em ${c.n}?`,
    a: `Sim. A Luzcor é uma das poucas lojas de iluminação da região que também vende material elétrico (fios, cabos, disjuntores, tomadas, interruptores, fontes e drivers de LED) e entrega na obra em ${c.n}, junto com a iluminação. O frete é grátis acima de um valor mínimo, informado no orçamento.`,
  },
];
