// Páginas internas: uma por intenção de busca. Estáticas, leves, sem 3D.
// Quatro delas mantêm o endereço exato do site antigo, para não perder o que o Google já conhece.
import logoLight from '../assets-fonte/logo-light.png';
import storeImg from '../assets-fonte/destino.jpg';
import { Footer } from './App.jsx';
import { Expositor } from './expositor.jsx';
import { CIDADES } from './cidades.js';
import PE from './pronta-entrega.json';
import { ADDRESS, CITIES, EMAIL, FAQ, HOURS, MAPS, PHONE_TXT, PHONE_TEL, REVIEWS, ROOMS, SITE, wa } from './data.js';

const WA = (m) => wa(m || 'Olá, Luzcor! Vim pelo site e gostaria de atendimento.');

function Header({ active = '' }) {
  const L = [
    ['/pronta-entrega/', 'Loja · pronta entrega', 'hl'],
    ['/luzcor-iluminacao-variedade-de-produtos/', 'Linhas e marcas'],
    ['/atelie-luminarias-sob-medida/', 'Ateliê'],
    ['/consultoria-de-iluminacao-em-telemaco-borba/', 'Consultoria'],
    ['/pronta-entrega/area-do-arquiteto/', 'Área do Arquiteto'],
    ['/orcamento-iluminacao-para-arquitetos/', 'Envie seu projeto'],
  ];
  return (
    <header className="p-nav">
      <a href="/" className="p-logo" aria-label="Luzcor Iluminação, página inicial">
        <img src={logoLight} alt="Luzcor Iluminação" width="407" height="104" />
      </a>
      <nav aria-label="Principal">
        {L.map(([h, t, hl]) => <a key={h} href={h} className={[hl && 'hl', active === h && 'on'].filter(Boolean).join(' ') || undefined} aria-current={active === h ? 'page' : undefined}>{t}</a>)}
      </nav>
      <a className="p-cart" href="/carrinho/" aria-label="Carrinho"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 4h2.2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/><circle cx="9.5" cy="19.5" r="1.4" fill="currentColor"/><circle cx="17" cy="19.5" r="1.4" fill="currentColor"/></svg><b>Carrinho</b> <span data-cart-count hidden></span></a>
      <a className="p-wa" href={WA()} target="_blank" rel="noopener">WhatsApp</a>
    </header>
  );
}

function Visit() {
  return (
    <section className="p-visit" aria-labelledby="visit-t">
      <figure>
        <img src={storeImg} alt="Fachada da Luzcor Iluminação ao entardecer, com o showroom de luminárias aceso, no Centro de Telêmaco Borba" width="1500" height="750" loading="lazy" />
      </figure>
      <div>
        <h2 id="visit-t">Visite o showroom em Telêmaco Borba</h2>
        <address>
          <a href={MAPS} target="_blank" rel="noopener">{ADDRESS.street}, {ADDRESS.district}, {ADDRESS.city} – {ADDRESS.uf}, CEP {ADDRESS.cep}</a>
          <br />Telefone e WhatsApp: <a href={'tel:' + PHONE_TEL}>{PHONE_TXT}</a>
          <br />{HOURS.filter(([, h]) => h !== 'Fechado').map(([d, h]) => `${d}: ${h}`).join(' · ')}
        </address>
        <div className="p-cta">
          <a className="btn" href={WA()} target="_blank" rel="noopener">Chamar no WhatsApp</a>
          <a className="btn btn-line" href={MAPS} target="_blank" rel="noopener">Como chegar</a>
          <a className="btn btn-line" href={'tel:' + PHONE_TEL}>Ligar</a>
        </div>
        <p className="p-rev"><a href={REVIEWS} target="_blank" rel="noopener">Ver o que os clientes dizem no Google</a></p>
      </div>
    </section>
  );
}

function Shell({ crumb, h1, kicker, lead, children, wide, parent, head = true, loja, active }) {
  return (
    <>
      <Header active={active} />
      <div className={loja ? 'loja' : undefined}>
      {loja && <p className="loja-strip"><span>Pronta entrega</span> Peças no showroom · retire hoje em Telêmaco Borba ou receba na obra em Ponta Grossa e região · <a href="/carrinho/">Seu carrinho</a></p>}
      <main className={wide ? 'p-main p-wide' : 'p-main'}>
        <nav className="p-crumb" aria-label="Você está em">
          <a href="/">Início</a> <span aria-hidden="true">/</span> {parent && <><a href={parent[0]}>{parent[1]}</a> <span aria-hidden="true">/</span> </>}<span>{crumb}</span>
        </nav>
        {head && <header className="p-head">
          <p className="chap-label">{kicker}</p>
          <h1>{h1}</h1>
          <p className="p-lead">{lead}</p>
        </header>}
        {children}
        <Visit />
      </main>
      </div>
      <Footer />
      <script src="/carrinho.js" defer></script>
    </>
  );
}

const MAIL = (assunto) => `mailto:${EMAIL}?subject=${encodeURIComponent(assunto)}`;

function EnvieProjeto({ origem }) {
  const msg = 'Olá, Luzcor! Sou arquiteto(a) e quero enviar um projeto para orçamento.' + (origem ? ' ' + origem : '');
  return (
    <section className="p-sec" id="envie-seu-projeto">
      <h2>Envie seu projeto para orçamento</h2>
      <p>
        Mande o projeto do seu cliente e a Luzcor devolve o orçamento completo da iluminação e do material elétrico
        em até 2 dias úteis.
      </p>
      <List items={[
        ['O que enviar', 'Planta luminotécnica, projeto em PDF ou DWG, ou uma lista de pontos e peças. Fotos e referências ajudam.'],
        ['O que você recebe', 'Iluminação e material elétrico orçados juntos, com alternativas por faixa de preço.'],
        ['Peças sob medida', 'Quando o projeto pede o que não existe pronto, o ateliê da Luzcor produz.'],
        ['Peças da loja no seu projeto', <>Na <a href="/pronta-entrega/area-do-arquiteto/">Área do Arquiteto</a> estão as peças à pronta entrega com ficha técnica e bloco 3D para SketchUp.</>],
        ['Prazo', 'Retorno em até 2 dias úteis.'],
      ]} />
      <div className="p-cta">
        <a className="btn" href={wa(msg)} target="_blank" rel="noopener">Enviar projeto pelo WhatsApp</a>
        <a className="btn btn-line" href={MAIL('Projeto para orçamento')}>Enviar por e-mail</a>
      </div>
    </section>
  );
}

const SHOWROOM_MSG = 'Olá, Luzcor! Sou arquiteto(a) e quero um showroom de luz técnica no meu escritório. Meu escritório fica em:';

function AtendemosSuaObra() {
  return (
    <section className="p-sec" id="entrega">
      <h2>Sua obra atendida sem sair da sua cidade</h2>
      <List items={[
        ['Tudo à distância', 'Orçamento, aprovação, pagamento e entrega resolvidos pelo WhatsApp. Não é preciso vir à loja.'],
        ['Entrega na obra', 'Quantas vezes a obra precisar, sem esperar dia fixo.'],
        ['Frete grátis', 'Para pedidos acima de um valor mínimo, informado no orçamento.'],
        ['Onde entregamos', <>Ponta Grossa, Castro, Carambeí, Tibagi, Imbaú, Reserva, Curiúva, Ortigueira, Ventania, Curitiba e toda a região. <a href="/iluminacao-campos-gerais/">Ver as cidades atendidas</a>.</>],
      ]} />
      <p>Quer ver as peças de perto? O showroom fica no Centro de Telêmaco Borba.</p>
    </section>
  );
}

const List = ({ items }) => (
  <ul className="p-list">{items.map(([t, d]) => <li key={t}><strong>{t}</strong>{d && <span>{d}</span>}</li>)}</ul>
);

/* ---------------- cidades vizinhas ---------------- */
// "Pensou em LED, pensou Luzcor": a mesma lista de assuntos em todas as páginas de cidade,
// para o Google e as IAs ligarem cada um deles à Luzcor na região.
const TEMAS = [
  ['LED', 'Lâmpadas LED, fitas e perfis de LED, refletores e painéis, com fonte e driver compatíveis.'],
  ['Perfis de LED sob medida', 'Linhas de luz no comprimento exato, como um perfil de LED de 5 metros inteiro, feitas no ateliê.'],
  ['Lustres, pendentes e luminárias', 'Da peça de destaque da sala de jantar ao pendente da ilha e à arandela da varanda.'],
  ['Projeto luminotécnico e consultoria de iluminação', 'Com Thiago Segantin, especialista em projetos luminotécnicos.'],
  ['Material elétrico', 'Fios, cabos, disjuntores, tomadas e interruptores junto com a iluminação.'],
];

const CidadesLinks = ({ atual }) => (
  <p className="p-cidades">
    {CIDADES.filter((c) => c.n !== atual).map((c, i, a) => (
      <span key={c.slug}><a href={'/' + c.slug}>{c.n}</a>{i < a.length - 1 ? ' · ' : ''}</span>
    ))}
    {' · '}<a href="/iluminacao-ponta-grossa/">Ponta Grossa</a>
  </p>
);

const cidadePage = (c) => {
  const faq = c.faq.map(([q, a]) => ({ q, a }));
  const daqui = 'Sou de ' + c.n + '.';
  return {
    path: c.slug,
    crumb: c.n,
    title: c.tt || `Loja de iluminação e LED para ${c.n} | Luzcor`,
    desc: c.desc,
    service: { name: `Iluminação, LED e material elétrico em ${c.n}`, type: 'Venda de iluminação com entrega na obra e consultoria' },
    faqItems: faq,
    city: c.n,
    body: () => (
      <Shell
        crumb={c.n}
        kicker={`${c.n} · Luzcor Iluminação`}
        h1={`Iluminação, LED e material elétrico para ${c.n}`}
        lead={c.lead}
      >
        <section className="p-sec">
          <h2>{c.foco.t}</h2>
          <p>{c.foco.p}</p>
          <List items={c.foco.itens} />
          <div className="p-cta">
            <a className="btn" href={WA(`Olá, Luzcor! ${daqui} Quero um orçamento de iluminação.`)} target="_blank" rel="noopener">Orçar pelo WhatsApp</a>
            <a className="btn btn-line" href={'tel:' + PHONE_TEL}>Ligar</a>
          </div>
        </section>
        <section className="p-sec">
          <h2>{c.dica.t}</h2>
          <p>{c.dica.p}</p>
        </section>
        <section className="p-sec">
          <h2>Entrega em {c.n}</h2>
          <p>
            {c.entrega} Frete grátis acima de um valor mínimo, informado no orçamento.{' '}
            <a href="/iluminacao-campos-gerais/">Veja todas as cidades atendidas</a>.
          </p>
        </section>
        <section className="p-sec p-temas">
          <h2>Em {c.n}, pensou em luz, pensou Luzcor</h2>
          <p>
            LED, <a href="/perfil-de-led-sob-medida/">perfis de LED sob medida</a>, lustres, pendentes e luminárias,{' '}
            <a href="/consultoria-de-iluminacao-em-telemaco-borba/">projeto luminotécnico e consultoria de iluminação</a> com
            Thiago Segantin e <a href="/luzcor-iluminacao-variedade-de-produtos/">material elétrico</a>: tudo num lugar só.
          </p>
        </section>
        {c.arq ? <EnvieProjeto origem={`Meu escritório fica em ${c.n}.`} /> : (
          <section className="p-sec">
            <h2>Arquiteto ou eletricista em {c.n}?</h2>
            <p>
              Arquitetos de {c.n} podem <a href="/orcamento-iluminacao-para-arquitetos/">enviar o projeto para orçamento</a>.
              Eletricistas têm <a href="/parceria-com-eletricista-em-telemaco-borba/">condições especiais de parceiro</a>.
            </p>
          </section>
        )}
        <section className="p-sec p-faq">
          {faq.map((f) => (
            <div key={f.q}>
              <h2>{f.q}</h2>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
        <section className="p-sec">
          <h2>Outras cidades atendidas</h2>
          <CidadesLinks atual={c.n} />
        </section>
      </Shell>
    ),
  };
};

const REGIAO = {
  path: 'iluminacao-campos-gerais/',
  crumb: 'Cidades atendidas',
  title: 'Iluminação e LED para Telêmaco Borba e cidades vizinhas | Luzcor',
  desc: 'Iluminação, LED, material elétrico e projeto luminotécnico para Imbaú, Tibagi, Reserva, Ortigueira, Curiúva, Ventania, Castro e Carambeí.',
  service: { name: 'Iluminação, LED e material elétrico para os Campos Gerais', type: 'Venda de iluminação com entrega na obra e consultoria' },
  body: () => (
    <Shell
      crumb="Cidades atendidas"
      kicker="Telêmaco Borba e região"
      h1="Pensou em luz na região de Telêmaco Borba, pensou Luzcor"
      lead="LED, perfis de LED, lustres, pendentes, luminárias, projeto luminotécnico, consultoria de iluminação e material elétrico. A Luzcor fica em Telêmaco Borba e atende as cidades vizinhas com orçamento pelo WhatsApp e entrega na obra."
    >
      <section className="p-sec">
        <h2>Cidades atendidas</h2>
        <ul className="p-list">
          {CIDADES.map((c) => (
            <li key={c.slug}><strong><a href={'/' + c.slug}>{c.n}</a></strong><span>{c.lead}</span></li>
          ))}
          <li><strong><a href="/iluminacao-ponta-grossa/">Ponta Grossa</a></strong><span>Para arquitetos e obras de Ponta Grossa: iluminação, material elétrico, peças sob medida e consultoria, com atendimento à distância.</span></li>
        </ul>
        <p>Também entregamos em Curitiba e em toda a região dos Campos Gerais.</p>
      </section>
      <section className="p-sec p-temas">
        <h2>O que a Luzcor resolve</h2>
        <List items={TEMAS} />
      </section>
      <AtendemosSuaObra />
    </Shell>
  ),
};

const PG_FAQ = [
  ['Qual loja de iluminação entrega na obra em Ponta Grossa?', 'A Luzcor Iluminação, de Telêmaco Borba, entrega lustres, pendentes, luminárias, LED e material elétrico na obra em Ponta Grossa, quantas vezes a obra precisar, com frete grátis acima de um valor mínimo. O orçamento é feito pelo WhatsApp (42) 3273-1964.'],
  ['Onde comprar lustre e pendente para Ponta Grossa?', 'Na Luzcor, que atende Ponta Grossa com lustres, pendentes, arandelas, spots e trilhos das principais marcas, além de pendentes produzidos sob medida no próprio ateliê.'],
  ['Onde comprar perfil de LED sob medida em Ponta Grossa?', 'O ateliê da Luzcor produz perfis de LED no comprimento exato do projeto, como peças de 5 metros inteiros, com a fita e a fonte certas, e entrega em Ponta Grossa.'],
  ['Arquitetos de Ponta Grossa podem enviar o projeto para orçamento?', 'Sim. O arquiteto envia o projeto pelo WhatsApp ou por e-mail e recebe em até 2 dias úteis o orçamento da iluminação e do material elétrico juntos, com alternativas por faixa de preço.'],
  ['Quem faz projeto luminotécnico em Ponta Grossa?', 'A consultoria de iluminação da Luzcor atende Ponta Grossa e é conduzida por Thiago Segantin, especialista em projetos luminotécnicos, para arquitetos, casas, lojas e empresas.'],
];

const GUIA_FAQ = [
  ['Qual o tamanho certo de lustre para a sala?', 'Some a largura e o comprimento da sala em metros e use o resultado em centímetros como diâmetro do lustre. Uma sala de 4 por 5 metros pede uma peça de cerca de 90 cm. A Luzcor confere a medida antes da compra.'],
  ['A que altura instalar o pendente sobre a mesa de jantar?', 'Entre 75 e 90 cm acima do tampo da mesa. Mais baixo atrapalha a visão de quem está sentado; mais alto ofusca e espalha a luz.'],
  ['Quantos pendentes colocar sobre a bancada ou ilha?', 'Divida o comprimento da bancada pelo espaço que cada peça ocupa, deixando de 60 a 75 cm entre os centros. Uma ilha de 2 metros costuma receber 2 ou 3 pendentes, a 65 a 80 cm acima do tampo.'],
  ['Onde comprar lustres e pendentes em Ponta Grossa e região?', 'A Luzcor Iluminação, em Telêmaco Borba, vende lustres, pendentes e luminárias das principais marcas e produz peças sob medida, com entrega na obra em Ponta Grossa, Castro, Carambeí, Tibagi e em toda a região. O orçamento é feito pelo WhatsApp (42) 3273-1964.'],
];

const GUIA = {
  path: 'como-escolher-lustre-e-pendente/',
  crumb: 'Guia: lustres e pendentes',
  title: 'Como escolher lustre e pendente: tamanho e altura | Luzcor',
  desc: 'Guia prático para acertar o tamanho do lustre, a altura do pendente sobre a mesa e a ilha, a temperatura de cor e a lâmpada certa. Luzcor Iluminação.',
  faqItems: GUIA_FAQ.map(([q, a]) => ({ q, a })),
  body: () => (
    <Shell
      crumb="Guia: lustres e pendentes"
      kicker="Guia Luzcor"
      h1="Como escolher lustre e pendente: tamanho, altura e a luz certa"
      lead="O lustre bonito na loja pode ficar pequeno na sala, e o pendente lindo pode ofuscar quem senta à mesa. Estas são as medidas que a equipe da Luzcor usa todos os dias para acertar a escolha."
    >
      <section className="p-sec">
        <h2>1. O tamanho do lustre para a sala</h2>
        <p>
          Some a largura e o comprimento da sala, em metros, e use o resultado em centímetros como diâmetro da peça.
          Uma sala de 4 por 5 metros pede um lustre de cerca de 90 cm; uma de 3 por 4 metros, cerca de 70 cm.
          Em pé-direito alto ou duplo, a peça pode e deve crescer.
        </p>
        <p>
          Em áreas de passagem, mantenha a parte mais baixa do lustre a pelo menos 2,10 m do piso, para ninguém bater a cabeça.
        </p>
      </section>
      <section className="p-sec">
        <h2>2. O pendente sobre a mesa de jantar</h2>
        <List items={[
          ['Largura', 'A peça deve ter cerca de 30 cm a menos que a largura do tampo, para não invadir o espaço de quem senta.'],
          ['Altura', 'Entre 75 e 90 cm acima do tampo. Assim a luz cai sobre a mesa e não nos olhos.'],
          ['Mesa comprida', 'Dois ou três pendentes menores em linha, ou um pendente linear, iluminam melhor que uma peça só.'],
        ]} />
      </section>
      <section className="p-sec">
        <h2>3. Pendentes sobre a bancada e a ilha</h2>
        <p>
          Deixe de 60 a 75 cm entre o centro de um pendente e o do próximo, e instale de 65 a 80 cm acima do tampo.
          Uma ilha de 2 metros costuma receber 2 ou 3 pendentes. Para cozinhar, combine os pendentes com uma luz neutra
          (4000K) sobre a área de trabalho, como um <a href="/perfil-de-led-sob-medida/">perfil de LED</a> sob o armário.
        </p>
      </section>
      <section className="p-sec">
        <h2>4. A cor da luz e a lâmpada</h2>
        <List items={[
          ['Luz quente (2700K a 3000K)', 'Sala, quartos, sala de jantar e varanda: deixa o ambiente acolhedor e valoriza madeira e tons quentes.'],
          ['Luz neutra (4000K)', 'Cozinha, lavanderia, banheiro e escritório: boa para trabalhar sem cansar a vista.'],
          ['Reprodução de cor (IRC 90 ou mais)', 'Mostra a cor real dos móveis, da pele e dos alimentos. Vale para toda a casa e é essencial em lojas.'],
          ['Dimmer', 'Se o lustre vai ter dimmer, as lâmpadas precisam ser dimerizáveis. Confira antes de comprar.'],
        ]} />
      </section>
      <section className="p-sec">
        <h2>5. Antes de comprar, confira</h2>
        <List items={[
          ['O ponto de luz', 'Está centralizado sobre a mesa ou a ilha? Se não, um gancho desviador resolve sem quebrar o forro.'],
          ['O peso da peça', 'Lustres de cristal ou metal pesado pedem fixação reforçada na laje.'],
          ['A voltagem e a lâmpada', 'Bivolt ou não, tipo de soquete e quantas lâmpadas a peça leva.'],
        ]} />
      </section>
      <section className="p-sec">
        <h2>Precisa de ajuda para escolher?</h2>
        <p>
          Mande uma foto do ambiente e as medidas pelo WhatsApp que a equipe da Luzcor sugere o tamanho e o modelo certos.
          A Luzcor fica em Telêmaco Borba e entrega na obra em <a href="/iluminacao-ponta-grossa/">Ponta Grossa</a>,{' '}
          <a href="/iluminacao-castro/">Castro</a>, <a href="/iluminacao-carambei/">Carambeí</a>, <a href="/iluminacao-tibagi/">Tibagi</a>,{' '}
          <a href="/iluminacao-imbau/">Imbaú</a> e em <a href="/iluminacao-campos-gerais/">toda a região</a>. Para projetos
          maiores, a <a href="/consultoria-de-iluminacao-em-telemaco-borba/">consultoria de iluminação</a> define a luz de cada ambiente.
        </p>
        <div className="p-cta">
          <a className="btn" href={WA('Olá, Luzcor! Li o guia de lustres e quero ajuda para escolher uma peça.')} target="_blank" rel="noopener">Pedir ajuda pelo WhatsApp</a>
        </div>
      </section>
      <section className="p-sec p-faq">
        {GUIA_FAQ.map(([q, a]) => (
          <div key={q}>
            <h2>{q}</h2>
            <p>{a}</p>
          </div>
        ))}
      </section>
    </Shell>
  ),
};

/* ---------------- conteúdo ---------------- */
const BASE = [
  {
    path: 'luzcor-iluminacao-variedade-de-produtos/',
    crumb: 'Linhas e marcas',
    title: 'Luminárias e material elétrico em Telêmaco Borba | Luzcor',
    desc: 'Lustres, pendentes, arandelas, spots, trilhos, perfis de LED, lâmpadas e material elétrico em Telêmaco Borba. Do essencial ao exclusivo, para todo projeto.',
    service: null,
    body: () => (
      <Shell
        crumb="Linhas e marcas"
        kicker="Loja de iluminação e material elétrico"
        h1="Luminárias, lâmpadas e material elétrico em Telêmaco Borba"
        lead="A Luzcor reúne iluminação e material elétrico na mesma loja. Das linhas do dia a dia às peças de destaque, para casas, lojas, escritórios e obras de Telêmaco Borba, Ponta Grossa e dos Campos Gerais."
      >
        <a className="go-loja" href="/pronta-entrega/">
          <span className="chap-label">Quer comprar agora?</span>
          <strong>Veja as {PE_ITENS.length} peças à pronta entrega, com foto, medidas e preço</strong>
          <span className="go-loja-cta">Ir para a loja →</span>
        </a>
        <section className="p-sec">
          <h2>Iluminação decorativa</h2>
          <List items={[
            ['Lustres', 'Peças de presença para salas de jantar, halls e pés-direitos duplos.'],
            ['Pendentes', 'Sobre ilhas, bancadas e mesas, de linhas simples a peças esculturais.'],
            ['Arandelas internas e externas', 'Para corredores, cabeceiras, escadas, varandas e fachadas.'],
            ['Abajures e luminárias de mesa e de piso', 'Luz de leitura e de aconchego, que acompanha a decoração.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Iluminação técnica e LED</h2>
          <List items={[
            ['Spots embutidos e de sobrepor', 'Luz de destaque e de efeito para forro de gesso, laje e marcenaria.'],
            ['Trilhos eletrificados', 'Para mover e reorientar a luz sem obra, em casas, lojas e galerias.'],
            ['Perfis e fitas de LED', 'Linhas de luz em sancas, nichos, rodapés e marcenaria, cortadas na medida.'],
            ['Plafons', 'Luz geral discreta e eficiente, de embutir ou sobrepor.'],
            ['Lâmpadas', 'LED, alta potência e especiais, na temperatura de cor certa para cada ambiente.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Iluminação externa</h2>
          <p>Refletores, balizadores, espetos de jardim e luminárias urbanas para fachadas, jardins, piscinas e áreas abertas.</p>
        </section>
        <section className="p-sec">
          <h2>Material elétrico</h2>
          <p>
            A Luzcor é uma das poucas lojas de iluminação da região que também tem material elétrico: fios, cabos,
            disjuntores, interruptores, tomadas, fontes e drivers de LED. A iluminação e a parte elétrica do projeto saem
            juntas, no mesmo pedido.
          </p>
        </section>
        <section className="p-sec">
          <h2>Não existe pronto? Produzimos sob medida</h2>
          <p>
            Quando a peça certa não está no mercado, o ateliê da Luzcor produz: um perfil de LED de 5 metros inteiro, um
            pendente no comprimento exato da mesa, uma composição exclusiva. <a href="/atelie-luminarias-sob-medida/">Conheça o ateliê</a>.
          </p>
        </section>
      </Shell>
    ),
  },
  {
    path: 'atelie-luminarias-sob-medida/',
    crumb: 'Ateliê',
    title: 'Luminárias e perfis de LED sob medida | Ateliê Luzcor',
    desc: 'O ateliê da Luzcor produz luminárias personalizadas: perfis de LED de 5 metros inteiros, pendentes no comprimento exato e peças exclusivas.',
    service: { name: 'Luminárias e perfis de LED sob medida', type: 'Fabricação de luminárias personalizadas' },
    body: () => (
      <Shell
        crumb="Ateliê"
        kicker="Ateliê de iluminação"
        h1="Luminárias e perfis de LED sob medida"
        lead="Além de loja, a Luzcor funciona como um ateliê de iluminação. Quando a peça certa não existe pronta no mercado, a gente produz, no tamanho, no acabamento e na luz que o projeto pede."
      >
        <section className="p-sec">
          <h2>O que o ateliê produz</h2>
          <List items={[
            ['Perfis de LED em peça única', 'Como um perfil de 5 metros inteiro, sem emendas aparentes, para sancas, marcenaria ou pendentes lineares.'],
            ['Pendentes no comprimento exato', 'Para mesas, ilhas e bancadas com medidas fora do padrão.'],
            ['Composições exclusivas', 'Conjuntos de peças pensados para um pé-direito duplo, um hall ou um projeto específico.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Para quem é</h2>
          <p>
            Para arquitetos e designers que precisam de uma solução que não está no catálogo de ninguém, e para clientes
            que querem uma peça feita para a sua casa. A consultoria de iluminação da Luzcor ajuda a definir medidas,
            acabamento e temperatura de cor.
          </p>
          <a className="btn" href={WA('Olá, Luzcor! Preciso de uma peça sob medida para um projeto:')} target="_blank" rel="noopener">Pedir uma peça sob medida</a>
        </section>
        <section className="p-sec">
          <h2>Luminárias sob medida para Ponta Grossa e Campos Gerais</h2>
          <p>
            O ateliê fica em Telêmaco Borba, mas atende obras de <a href="/iluminacao-ponta-grossa/">Ponta Grossa</a>, Castro,
            Carambeí, Tibagi e de toda a região. As medidas, o acabamento e a luz são definidos pelo WhatsApp, com o projeto ou
            com fotos e medidas do ambiente, e a peça pronta é entregue na obra. Veja também o{' '}
            <a href="/pendente-linear-sob-medida/">pendente linear sob medida</a>, o{' '}
            <a href="/perfil-de-led-sob-medida/">perfil de LED sob medida</a> e os{' '}
            <a href="/lustre-para-pe-direito-duplo/">lustres para pé-direito duplo</a>.
          </p>
        </section>
      </Shell>
    ),
  },
  {
    path: 'pendente-linear-sob-medida/',
    crumb: 'Pendente linear sob medida',
    title: 'Pendente linear sob medida para mesa, ilha e bancada | Luzcor',
    desc: 'Pendente linear de LED no comprimento exato da mesa, da ilha ou da bancada, feito no ateliê da Luzcor. Entrega em Ponta Grossa, Telêmaco Borba e Campos Gerais.',
    service: { name: 'Pendente linear de LED sob medida', type: 'Fabricação de luminárias sob medida' },
    body: () => (
      <Shell
        crumb="Pendente linear sob medida"
        kicker="Ateliê Luzcor"
        h1="Pendente linear sob medida para mesa, ilha e bancada"
        lead="Mesa de 2,40 m, ilha de 3 metros, bancada fora do padrão: o pendente pronto quase nunca tem a medida certa. No ateliê da Luzcor, o pendente linear é feito no comprimento que o projeto pede."
      >
        <section className="p-sec">
          <h2>Como definir o tamanho certo</h2>
          <List items={[
            ['Comprimento', 'Uma referência comum é o pendente ter cerca de dois terços do comprimento da mesa ou da ilha, sem passar das pontas.'],
            ['Altura', 'Em geral, entre 70 e 90 cm acima do tampo, para iluminar sem atrapalhar a visão de quem está sentado.'],
            ['Luz', 'Luz quente (2700K a 3000K) na mesa de jantar; neutra (3000K a 4000K) onde se cozinha ou se trabalha.'],
            ['Facho', 'Luz só para baixo, ou para baixo e para cima, que também ilumina o teto e deixa o ambiente mais amplo.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>O que pode ser personalizado</h2>
          <List items={[
            ['Medida exata', 'Peça inteira, sem emendas aparentes na linha de luz.'],
            ['Acabamento', 'Cor do perfil e tipo de difusor.'],
            ['Dimerização', 'Para ajustar a intensidade conforme o momento.'],
            ['Instalação', 'Altura dos cabos e posição da fonte definidas para o seu forro.'],
          ]} />
          <p>
            Para linhas de luz embutidas no forro ou na marcenaria, veja o{' '}
            <a href="/perfil-de-led-sob-medida/">perfil de LED sob medida</a>.
          </p>
        </section>
        <EnvieProjeto origem="O projeto tem pendente linear sob medida." />
        <AtendemosSuaObra />
      </Shell>
    ),
  },
  {
    path: 'lustre-para-pe-direito-duplo/',
    crumb: 'Lustre para pé-direito duplo',
    title: 'Lustre para pé-direito duplo: como escolher | Luzcor',
    desc: 'Tamanho, altura e tipo de lustre para salas e halls com pé-direito duplo. Peças prontas e composições sob medida, com entrega em Ponta Grossa e Campos Gerais.',
    service: { name: 'Lustres e composições para pé-direito duplo', type: 'Venda e fabricação de luminárias' },
    body: () => (
      <Shell
        crumb="Lustre para pé-direito duplo"
        kicker="Iluminação decorativa"
        h1="Lustre para pé-direito duplo: como escolher a peça certa"
        lead="No pé-direito duplo, o lustre é a peça que dá escala ao ambiente. Pequeno demais, some no vazio; mal posicionado, ofusca quem está no mezanino. A Luzcor ajuda a escolher, entre peças prontas e composições feitas no ateliê."
      >
        <section className="p-sec">
          <h2>Tamanho e altura</h2>
          <List items={[
            ['Diâmetro', 'Uma conta de referência: some a largura e o comprimento do ambiente em metros e use o resultado em centímetros. Uma sala de 5 m por 6 m pede uma peça de cerca de 110 cm.'],
            ['Altura do lustre', 'Em pé-direito duplo, peças verticais ou em cascata ocupam melhor o vão do que uma peça baixa e larga.'],
            ['Altura de instalação', 'A base da peça costuma ficar acima da altura do mezanino ou, no mínimo, a cerca de 2,10 m do piso onde se circula.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>O que levar em conta além da beleza</h2>
          <List items={[
            ['Manutenção', 'Prefira lâmpadas de longa duração e pense em como a peça será limpa e alcançada.'],
            ['Ofuscamento', 'Quem olha do mezanino vê o lustre de cima: lâmpadas aparentes podem incomodar.'],
            ['Luz complementar', 'O lustre decora; arandelas, perfis indiretos e spots completam a luz do ambiente.'],
            ['Peso e fixação', 'O teto precisa de ponto preparado para o peso da peça.'],
          ]} />
          <p>
            Quando nenhuma peça pronta tem a escala certa, o <a href="/atelie-luminarias-sob-medida/">ateliê da Luzcor</a> produz
            uma composição para o vão. Veja também o <a href="/como-escolher-lustre-e-pendente/">guia de lustres e pendentes</a>.
          </p>
        </section>
        <EnvieProjeto origem="O projeto tem pé-direito duplo." />
        <AtendemosSuaObra />
      </Shell>
    ),
  },
  {
    path: 'iluminacao-de-fachada/',
    crumb: 'Iluminação de fachada',
    title: 'Iluminação de fachada residencial e comercial | Luzcor',
    desc: 'Projetores, arandelas, balizadores e fitas de LED para fachadas, jardins e muros, com orientação técnica. Telêmaco Borba, Ponta Grossa e Campos Gerais.',
    service: { name: 'Iluminação de fachadas e áreas externas', type: 'Venda e consultoria de iluminação' },
    body: () => (
      <Shell
        crumb="Iluminação de fachada"
        kicker="Áreas externas"
        h1="Iluminação de fachada para casas e empresas"
        lead="A fachada é a primeira impressão de uma casa ou de um negócio, e à noite quem define essa impressão é a luz. A Luzcor fornece as peças e orienta a composição, para casas, lojas e empresas de Telêmaco Borba, Ponta Grossa e região."
      >
        <section className="p-sec">
          <h2>As peças mais usadas em fachadas</h2>
          <List items={[
            ['Projetores e espetos', 'Para destacar paredes, texturas, colunas e árvores, de baixo para cima.'],
            ['Arandelas', 'Para marcar a entrada e os muros, com facho para cima, para baixo ou nos dois sentidos.'],
            ['Balizadores', 'Para caminhos, escadas e degraus, com luz baixa que guia sem ofuscar.'],
            ['Fitas e perfis de LED', 'Para linhas de luz em beirais, marquises, muros e letreiros.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>O que observar antes de comprar</h2>
          <List items={[
            ['Proteção contra água e poeira', 'Para área externa, procure peças com grau de proteção IP65 ou maior; em espetos de jardim, IP67.'],
            ['Temperatura de cor', 'Luz quente (2700K a 3000K) valoriza madeira, pedra e jardins; em fachadas comerciais, a luz neutra também funciona bem.'],
            ['Facho', 'Facho fechado desenha linhas e destaca detalhes; facho aberto lava a parede inteira.'],
            ['Comando', 'Sensor de presença, fotocélula ou programador para acender e apagar sozinho.'],
          ]} />
          <p>
            Para um estudo completo da fachada, conheça a{' '}
            <a href="/consultoria-de-iluminacao-em-telemaco-borba/">consultoria e o projeto luminotécnico</a>. Para lojas e
            empresas, veja também a <a href="/iluminacao-comercial/">iluminação comercial</a>.
          </p>
        </section>
        <EnvieProjeto origem="O projeto é de iluminação de fachada." />
        <AtendemosSuaObra />
      </Shell>
    ),
  },
  {
    path: 'iluminacao-comercial/',
    crumb: 'Iluminação comercial',
    title: 'Iluminação comercial para lojas, clínicas e escritórios | Luzcor',
    desc: 'Iluminação para lojas, vitrines, clínicas, escritórios e restaurantes: peças, material elétrico e consultoria num fornecedor só. Telêmaco Borba, Ponta Grossa e região.',
    service: { name: 'Iluminação comercial', type: 'Venda e consultoria de iluminação comercial' },
    body: () => (
      <Shell
        crumb="Iluminação comercial"
        kicker="Para empresas"
        h1="Iluminação comercial para lojas, clínicas e escritórios"
        lead="No comércio, a luz faz parte da venda: mostra o produto, conduz o cliente e cuida de quem trabalha ali o dia todo. A Luzcor fornece a iluminação e o material elétrico do ponto comercial e orienta cada ambiente."
      >
        <section className="p-sec">
          <h2>Cada negócio pede uma luz</h2>
          <List items={[
            ['Lojas e vitrines', 'Trilhos e spots direcionáveis para destacar produtos, com IRC alto para mostrar as cores como elas são.'],
            ['Clínicas e consultórios', 'Luz uniforme e confortável na recepção e luz neutra, sem sombras, onde se atende.'],
            ['Escritórios', 'Painéis e perfis de LED sem ofuscamento nas telas, com luz neutra para trabalhar.'],
            ['Restaurantes e cafés', 'Luz quente e pontual sobre as mesas, que convida a ficar.'],
            ['Fachadas e letreiros', <>A marca visível à noite. Veja a <a href="/iluminacao-de-fachada/">iluminação de fachada</a>.</>],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Por que comprar a iluminação e a elétrica juntas</h2>
          <List items={[
            ['Um pedido só', 'Luminárias, perfis, fitas, drivers, fios, disjuntores e interruptores no mesmo orçamento.'],
            ['Economia de energia', 'LED bem especificado reduz a conta de luz de quem fica aberto o dia todo.'],
            ['Peças sob medida', <>Quando o espaço pede uma linha de luz ou um pendente fora do padrão, o <a href="/atelie-luminarias-sob-medida/">ateliê</a> produz.</>],
            ['Consultoria', <>Apoio na definição dos pontos de luz com a <a href="/consultoria-de-iluminacao-em-telemaco-borba/">consultoria de iluminação</a>.</>],
          ]} />
        </section>
        <EnvieProjeto origem="O projeto é de um espaço comercial." />
        <AtendemosSuaObra />
      </Shell>
    ),
  },
  {
    path: 'consultoria-de-iluminacao-em-telemaco-borba/',
    crumb: 'Consultoria',
    title: 'Consultoria e projeto luminotécnico em Telêmaco Borba | Luzcor',
    desc: 'Consultoria de iluminação com Thiago Segantin para arquitetos e clientes de Telêmaco Borba e Ponta Grossa: pontos de luz, temperatura de cor e peças.',
    service: { name: 'Consultoria de iluminação e projeto luminotécnico', type: 'Consultoria de iluminação' },
    body: () => (
      <Shell
        crumb="Consultoria"
        kicker="Consultoria de iluminação"
        h1="Consultoria e projeto luminotécnico em Telêmaco Borba"
        lead="A consultoria da Luzcor é conduzida por Thiago Segantin, especialista em projetos luminotécnicos. Ela atende arquitetos, designers e clientes finais de Telêmaco Borba, Ponta Grossa e de toda a região dos Campos Gerais."
      >
        <section className="p-sec">
          <h2>Como a consultoria ajuda</h2>
          <List items={[
            ['Para o arquiteto', 'Apoio técnico na definição dos pontos de luz, das temperaturas de cor e das peças.'],
            ['Para o cliente do arquiteto', 'Atendimento no showroom, com as peças de perto e alinhado ao que o projeto pede.'],
            ['Projeto luminotécnico', 'Quando o escritório precisa, apresentamos o projeto de iluminação completo.'],
            ['Soluções técnicas', 'Nem todo escritório tem foco em iluminação. A parte técnica, a gente resolve junto.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Como funciona</h2>
          <ol className="p-steps">
            <li><strong>Conversa.</strong> Entendemos o projeto, a planta, o estilo e como cada ambiente vai ser usado.</li>
            <li><strong>Projeto luminotécnico.</strong> Definimos os pontos de luz, os efeitos e a temperatura de cor de cada ambiente.</li>
            <li><strong>Escolha das peças.</strong> No showroom, com as luminárias de perto e orientação técnica.</li>
            <li><strong>Execução.</strong> Iluminação e material elétrico no mesmo pedido, e indicação de eletricistas parceiros.</li>
          </ol>
        </section>
        <section className="p-sec">
          <h2>Temperatura de cor para cada ambiente</h2>
          <p>Um guia rápido do que usamos nos projetos. Quanto menor o número em Kelvin, mais quente e acolhedora a luz.</p>
          <table className="p-table">
            <thead><tr><th>Ambiente</th><th>Temperatura</th><th>Dica</th></tr></thead>
            <tbody>{ROOMS.map((r) => <tr key={r.name}><td>{r.name}</td><td>{r.k}</td><td>{r.tip}</td></tr>)}</tbody>
          </table>
          <a className="btn" href={WA('Olá! Quero conversar sobre consultoria de iluminação com a Luzcor.')} target="_blank" rel="noopener">Agendar uma conversa</a>
        </section>
      </Shell>
    ),
  },
  {
    path: 'parceria-com-arquitetos-telemaco-borba/',
    crumb: 'Arquitetos',
    title: 'Parceria com arquitetos em Telêmaco Borba e Ponta Grossa | Luzcor',
    desc: 'A Luzcor trabalha com arquitetos de Telêmaco Borba, Ponta Grossa e Campos Gerais: consultoria, projeto luminotécnico, peças sob medida e condições especiais.',
    service: { name: 'Parceria com arquitetos e designers de interiores', type: 'Programa de parceria' },
    body: () => (
      <Shell
        crumb="Arquitetos"
        kicker="Parceria com arquitetos"
        h1="Parceria com arquitetos em Telêmaco Borba e Ponta Grossa"
        lead="A Luzcor nasceu para trabalhar com arquitetos. Muito do que fazemos, nem todo escritório sabe: consultoria para você e para o seu cliente, projeto luminotécnico, peças sob medida e a parte elétrica da obra no mesmo pedido."
      >
        <EnvieProjeto />
        <section className="p-sec">
          <h2>O que o escritório parceiro recebe</h2>
          <List items={[
            ['Condições especiais', 'Descontos exclusivos para o escritório parceiro.'],
            ['Consultoria para você e para o seu cliente', 'Apoio técnico ao arquiteto e atendimento ao cliente no showroom.'],
            ['Projeto luminotécnico', 'Apresentamos o projeto de iluminação quando o escritório precisar.'],
            ['Peças sob medida', 'Produzidas no ateliê da Luzcor, como perfis de LED de 5 metros e pendentes no comprimento exato.'],
            ['Pedido único', 'Iluminação e material elétrico da obra juntos.'],
            ['Treinamentos', 'Sobre novidades e tecnologias em iluminação.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Arquitetos de Ponta Grossa e dos Campos Gerais</h2>
          <p>
            Atendemos escritórios e obras de Ponta Grossa, Castro, Carambeí, Tibagi e de toda a região. A conversa começa
            pelo WhatsApp e continua no showroom, em Telêmaco Borba. <a href="/iluminacao-ponta-grossa/">Veja como atendemos Ponta Grossa</a>.
          </p>
          <a className="btn" href={WA('Olá! Sou arquiteto(a) e quero conhecer a parceria com a Luzcor. Meu escritório fica em:')} target="_blank" rel="noopener">Quero ser parceiro</a>
        </section>
      </Shell>
    ),
  },
  {
    path: 'parceria-com-eletricista-em-telemaco-borba/',
    crumb: 'Eletricistas',
    title: 'Parceria com eletricistas em Telêmaco Borba | Luzcor',
    desc: 'Eletricistas parceiros da Luzcor têm condições especiais, orientação técnica e treinamentos, com iluminação e material elétrico na mesma loja.',
    service: { name: 'Parceria com eletricistas', type: 'Programa de parceria' },
    body: () => (
      <Shell
        crumb="Eletricistas"
        kicker="Parceria com eletricistas"
        h1="Parceria com eletricistas em Telêmaco Borba"
        lead="Iluminação e material elétrico na mesma loja, com orientação técnica e condições especiais para quem instala."
      >
        <section className="p-sec">
          <h2>O que o eletricista parceiro recebe</h2>
          <List items={[
            ['Condições especiais', 'Descontos exclusivos em produtos.'],
            ['Orientação técnica', 'Ajuda na escolha dos produtos certos para cada instalação.'],
            ['Treinamentos e workshops', 'Sobre novas tecnologias de iluminação e boas práticas.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Iluminação e material elétrico no mesmo balcão</h2>
          <p>
            Luminárias, lâmpadas, perfis e fitas de LED, fontes e drivers, fios, cabos, disjuntores, interruptores e
            tomadas na mesma loja. Menos idas a fornecedores diferentes e a obra anda. Quando o cliente precisa de uma
            peça que não existe pronta, o <a href="/atelie-luminarias-sob-medida/">ateliê da Luzcor</a> produz sob medida.
          </p>
          <a className="btn" href={WA('Olá! Sou eletricista e quero conhecer a parceria com a Luzcor.')} target="_blank" rel="noopener">Quero ser parceiro</a>
        </section>
      </Shell>
    ),
  },
  {
    path: 'iluminacao-ponta-grossa/',
    crumb: 'Ponta Grossa',
    title: 'Loja de iluminação para Ponta Grossa, com entrega na obra | Luzcor',
    desc: 'Lustres, pendentes, perfis de LED sob medida e material elétrico entregues na sua obra em Ponta Grossa. Orçamento pelo WhatsApp e nota 5,0 no Google.',
    service: { name: 'Loja de iluminação e material elétrico para Ponta Grossa', type: 'Venda de iluminação com entrega na obra e consultoria' },
    city: 'Ponta Grossa',
    faqItems: PG_FAQ.map(([q, a]) => ({ q, a })),
    body: () => (
      <Shell
        crumb="Ponta Grossa"
        kicker="Ponta Grossa e Campos Gerais"
        h1="Loja de iluminação para Ponta Grossa: arquitetos, obras e casas"
        lead="A Luzcor é uma loja de iluminação e material elétrico de Telêmaco Borba que atende Ponta Grossa inteira, com orçamento à distância e entrega na obra. Para escritórios de arquitetura, é um parceiro de iluminação completo: produtos, material elétrico, peças sob medida e consultoria."
      >
        <section className="p-sec">
          <h2>O que a Luzcor entrega em Ponta Grossa</h2>
          <List items={[
            ['Lustres, pendentes e luminárias', 'Peças decorativas das principais marcas, da sala de jantar à fachada.'],
            ['LED e iluminação técnica', 'Spots, trilhos, painéis, fitas e perfis de LED, com fonte e driver compatíveis.'],
            ['Perfis de LED sob medida', 'O ateliê da Luzcor produz linhas de luz no comprimento exato, como um perfil de 5 metros inteiro.'],
            ['Material elétrico', 'Fios, cabos, disjuntores, tomadas e interruptores no mesmo pedido da iluminação.'],
            ['Consultoria de iluminação', 'Com Thiago Segantin, para o arquiteto e para o cliente dele, com projeto luminotécnico quando necessário.'],
          ]} />
          <div className="p-cta">
            <a className="btn" href={WA('Olá, Luzcor! Sou arquiteto(a) de Ponta Grossa e quero enviar um projeto para orçamento.')} target="_blank" rel="noopener">Sou arquiteto(a): enviar projeto</a>
            <a className="btn btn-line" href={WA('Olá, Luzcor! Sou de Ponta Grossa e quero um orçamento de iluminação para a minha casa, loja ou obra.')} target="_blank" rel="noopener">Orçar para minha casa, loja ou obra</a>
          </div>
        </section>
        <EnvieProjeto origem="Meu escritório fica em Ponta Grossa." />
        <section className="p-sec">
          <h2>Por que escritórios de Ponta Grossa orçam com a Luzcor</h2>
          <p>
            Em projeto de arquitetura, a iluminação costuma ser cotada aos pedaços: luminária numa loja, fita de LED em outra,
            driver e material elétrico em uma terceira. Quando as peças chegam, a fonte não serve para a fita ou a temperatura de cor
            muda de um ambiente para o outro. A Luzcor recebe o projeto inteiro e devolve um orçamento só, com o conjunto conferido.
          </p>
          <List items={[
            ['Retorno em até 2 dias úteis', 'Iluminação e material elétrico orçados juntos, com alternativas por faixa de preço.'],
            ['O que não existe pronto', 'Pendentes no comprimento exato e perfis de LED inteiros, feitos no ateliê.'],
            ['Sem precisar vir à loja', 'Orçamento, aprovação, pagamento e entrega resolvidos à distância.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Bairros e regiões atendidos em Ponta Grossa</h2>
          <p>
            A Luzcor entrega em obras de toda Ponta Grossa: Centro, Uvaranas, Oficinas, Jardim Carvalho, Estrela, Órfãs, Nova Rússia,
            Contorno, Boa Vista, Chapada, Olarias, Colônia Dona Luiza e demais bairros, além de condomínios e áreas rurais do município.
            Também atendemos <a href="/iluminacao-castro/">Castro</a>, <a href="/iluminacao-carambei/">Carambeí</a> e{' '}
            <a href="/iluminacao-campos-gerais/">todas as cidades dos Campos Gerais</a>.
          </p>
        </section>
        <AtendemosSuaObra />
        <section className="p-sec">
          <h2>Dica para quem está construindo em Ponta Grossa</h2>
          <p>
            Ponta Grossa tem inverno frio e dias curtos, e a casa passa boa parte do tempo com a luz acesa. Nos ambientes de estar,
            prefira luz quente (2700K a 3000K) em vários pontos baixos, como arandelas, abajures e perfis indiretos, em vez de uma
            única luz forte no centro do teto. Na cozinha e no escritório, use luz neutra (4000K) onde se trabalha.
          </p>
          <p>
            Guias para a sua obra: <a href="/pendente-linear-sob-medida/">pendente linear sob medida</a>,{' '}
            <a href="/lustre-para-pe-direito-duplo/">lustre para pé-direito duplo</a>,{' '}
            <a href="/iluminacao-de-fachada/">iluminação de fachada</a> e{' '}
            <a href="/iluminacao-comercial/">iluminação comercial</a>.
          </p>
        </section>
        <section className="p-sec p-faq">
          {PG_FAQ.map(([q, a]) => (
            <div key={q}>
              <h2>{q}</h2>
              <p>{a}</p>
            </div>
          ))}
        </section>
      </Shell>
    ),
  },
  {
    path: 'orcamento-iluminacao-para-arquitetos/',
    crumb: 'Envie seu projeto',
    title: 'Orçamento de iluminação para arquitetos | Luzcor',
    desc: 'Arquitetos de Telêmaco Borba, Ponta Grossa e Campos Gerais: envie o projeto e receba em até 2 dias úteis o orçamento da iluminação e do material elétrico juntos.',
    service: { name: 'Orçamento de iluminação e material elétrico para projetos de arquitetura', type: 'Orçamento para arquitetos' },
    body: () => (
      <Shell
        crumb="Envie seu projeto"
        kicker="Para arquitetos"
        h1="Envie seu projeto: a Luzcor orça a iluminação e a elétrica juntas"
        lead="Para escritórios de Telêmaco Borba, Ponta Grossa e dos Campos Gerais. Você manda o projeto do cliente e recebe, num pedido só, o orçamento das luminárias, dos perfis e fitas de LED, dos drivers e do material elétrico."
      >
        <EnvieProjeto />
        <AtendemosSuaObra />
        <section className="p-sec">
          <h2>Por que orçar o projeto inteiro num fornecedor só</h2>
          <List items={[
            ['Um pedido, não cinco', 'Luminárias, perfis, fitas, drivers, fios, disjuntores, tomadas e interruptores no mesmo orçamento.'],
            ['Conjunto que conversa', 'Fonte certa para cada fita, temperatura de cor coerente entre os ambientes e peças que combinam entre si.'],
            ['Alternativas por faixa de preço', 'Para o seu cliente decidir com você, sem refazer o projeto.'],
            ['O que não existe pronto', 'O ateliê da Luzcor produz peças sob medida, como perfis de LED de 5 metros inteiros.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Como funciona</h2>
          <ol className="p-steps">
            <li>Você envia o projeto pelo WhatsApp ou por e-mail.</li>
            <li>A Luzcor revisa e, se faltar alguma informação, fala com você antes de orçar.</li>
            <li>Você recebe o orçamento em até 2 dias úteis.</li>
            <li>Aprovado, o pagamento e a entrega na obra também se resolvem à distância.</li>
          </ol>
        </section>
        <section className="p-sec">
          <h2>O que ajuda a orçar mais rápido</h2>
          <List items={[
            ['Pontos de luz', 'Planta com a posição de cada ponto e o tipo de peça.'],
            ['Especificação ou referência', 'Modelo, marca ou uma foto do efeito que você quer.'],
            ['Temperatura de cor', 'A que o projeto pede em cada ambiente.'],
            ['Medidas', 'Comprimento de sancas, nichos, marcenaria e perfis.'],
          ]} />
          <p>
            Veja também a <a href="/parceria-com-arquitetos-telemaco-borba/">parceria com arquitetos</a> e o{' '}
            <a href="/perfil-de-led-sob-medida/">perfil de LED sob medida</a>.
          </p>
        </section>
      </Shell>
    ),
  },
  {
    path: 'perfil-de-led-sob-medida/',
    crumb: 'Perfil de LED sob medida',
    title: 'Perfil de LED sob medida para projetos de arquitetura | Luzcor',
    desc: 'Perfis de LED no comprimento exato, como peças de 5 metros inteiros, feitos no ateliê da Luzcor para arquitetos de Telêmaco Borba e região.',
    service: { name: 'Perfil de LED sob medida', type: 'Fabricação de luminárias sob medida' },
    body: () => (
      <Shell
        crumb="Perfil de LED sob medida"
        kicker="Ateliê Luzcor"
        h1="Perfil de LED sob medida para o seu projeto"
        lead="Quando o projeto pede uma linha de luz inteira de 5 metros, um comprimento fora do padrão ou um pendente linear no tamanho exato, o ateliê da Luzcor produz a peça."
      >
        <section className="p-sec">
          <h2>O que especificar no projeto</h2>
          <List items={[
            ['Comprimento', 'A medida exata e se a peça deve ser inteira, sem emendas aparentes.'],
            ['Instalação', 'Embutido no forro ou na marcenaria, de sobrepor ou pendente.'],
            ['Temperatura de cor e IRC', 'O tom da luz em Kelvin e a fidelidade de cor que o ambiente pede.'],
            ['Potência e driver', 'Watts por metro e onde a fonte vai ficar escondida.'],
            ['Acabamento', 'Cor do perfil e tipo de difusor.'],
          ]} />
        </section>
        <section className="p-sec">
          <h2>Por que sob medida</h2>
          <p>
            Perfil cortado e emendado na obra deixa marcas na linha de luz. Feito no comprimento certo, a peça chega
            pronta para instalar e o efeito do projeto aparece como foi desenhado. Veja mais sobre o{' '}
            <a href="/atelie-luminarias-sob-medida/">ateliê de luminárias sob medida</a>.
          </p>
        </section>
        <EnvieProjeto origem="O projeto tem perfil de LED sob medida." />
      </Shell>
    ),
  },
  {
    path: 'showroom-de-luz-tecnica-no-seu-escritorio/',
    // Página reservada: sem link no site, fora do sitemap e com noindex. Só é aberta por quem recebe o link.
    private: true,
    crumb: 'Showroom no seu escritório',
    title: 'Showroom de luz técnica no seu escritório, sem custo | Luzcor',
    desc: 'Para arquitetos: a Luzcor fabrica e instala um expositor de luz técnica no seu escritório, padrão ou personalizado, sem custo.',
    service: { name: 'Showroom de luz técnica no escritório de arquitetura', type: 'Programa para arquitetos' },
    body: () => (
      <>
        <Header />
        <main className="sh">
          <section className="sh-hero">
            <div className="sh-copy">
              <p className="chap-label">Convite para escritórios de arquitetura</p>
              <h1>Um showroom de luz técnica <em>no seu escritório.</em></h1>
              <p className="sh-lead">Fabricado e instalado pela Luzcor. <strong>Sem custo.</strong></p>
              <a className="btn" href={wa(SHOWROOM_MSG)} target="_blank" rel="noopener">Quero no meu escritório</a>
            </div>
            <figure className="sh-fig">
              <Expositor />
              <figcaption>Expositor ilustrativo · 1 m × 2 m</figcaption>
            </figure>
          </section>

          <section className="sh-cards" aria-label="Por que ter">
            <div><span>01</span><h2>Seu cliente vê a luz</h2><p>Quente ou fria, destaque ou geral. Ao vivo, na reunião.</p></div>
            <div><span>02</span><h2>Padrão ou do seu jeito</h2><p>Nosso modelo ou um personalizado para o seu espaço.</p></div>
            <div><span>03</span><h2>Sem custo</h2><p>Você não paga o móvel nem a instalação.</p></div>
          </section>

          <section className="sh-steps" aria-labelledby="sh-como">
            <h2 id="sh-como">Como funciona</h2>
            <ol>
              <li><b>1</b>Você pede</li>
              <li><b>2</b>A gente conversa</li>
              <li><b>3</b>Fabricamos</li>
              <li><b>4</b>Instalamos</li>
            </ol>
          </section>

          <section className="sh-deal">
            <p className="chap-label">Em troca</p>
            <p className="sh-deal-t">Só uma coisa: a Luzcor na sua lista de orçamentos.</p>
            <p>Mande seus projetos para a gente orçar. Fechar é sempre escolha sua.</p>
          </section>

          <section className="sh-end">
            <p className="sh-vagas">Vagas limitadas · Telêmaco Borba, Ponta Grossa e Campos Gerais</p>
            <div className="p-cta">
              <a className="btn" href={wa(SHOWROOM_MSG)} target="_blank" rel="noopener">Quero no meu escritório</a>
              <a className="btn btn-line" href={MAIL('Showroom de luz técnica no meu escritório')}>Pedir por e-mail</a>
            </div>
          </section>
        </main>
        <Footer />
      </>
    ),
  },
  {
    path: 'perguntas-frequentes/',
    crumb: 'Perguntas frequentes',
    title: 'Perguntas frequentes | Luzcor Iluminação, Telêmaco Borba',
    desc: 'Endereço, horário, região atendida, material elétrico, peças sob medida, consultoria e parceria com arquitetos: as respostas sobre a Luzcor Iluminação.',
    faq: true,
    body: () => (
      <Shell
        crumb="Perguntas frequentes"
        kicker="Dúvidas"
        h1="Perguntas frequentes sobre a Luzcor"
        lead="O que mais nos perguntam antes de visitar a loja ou começar um projeto."
      >
        <section className="p-sec p-faq">
          {FAQ.map((f) => (
            <div key={f.q}>
              <h2>{f.q}</h2>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      </Shell>
    ),
  },
];


/* ---------------- Pronta entrega: catálogo da loja (gerado a partir do catálogo em PDF) ---------------- */
const PE_ITENS = PE.itens;
const PE_SLUG = (c) => c.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const brl = (v) => 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const peMin = (it) => (it.variantes ? Math.min(...it.variantes.map((v) => v.por)) : it.por);
const peMsg = (it) => `Olá, Luzcor! Vi no site e tenho interesse na peça ${it.nome}${it.codigo ? ` (cód. ${it.codigo})` : ''}, ${it.variantes ? 'a partir de ' + brl(peMin(it)) : 'por ' + brl(it.por)}. Ainda está disponível?`;
// Estoque (campo "estoque" no JSON): vazio = na loja; "reposicao" = esgotado, aceita encomenda; "esgotado" = sem venda.
const PE_DISP = PE_ITENS.filter((i) => !i.estoque).length;
const peEnc = (it) => WA(`Olá, Luzcor! Vi no site que a peça ${it.nome}${it.codigo ? ` (cód. ${it.codigo})` : ''} está esgotada, aguardando reposição. Quero encomendar para chegar o mais rápido possível. Podem me confirmar o prazo e o valor?`);
const peParecida = (it) => WA(`Olá, Luzcor! Vi no site que a peça ${it.nome}${it.codigo ? ` (cód. ${it.codigo})` : ''} está esgotada. Vocês têm alguma parecida?`);
const PE_INTRO = {
  'LED contemporâneo': 'Fitas e laços de luz contínua, com desenho escultural.',
  'Anéis e geometrias': 'Anéis, quadrados e hexágonos de luz para pé-direito alto e composições gráficas.',
  'Globos e jabuticabas': 'Globos de vidro leitoso, âmbar, fumê ou transparente, em estruturas lineares, radiais e moleculares.',
  'Lineares, perfis e spots': 'Réguas, perfis e spots para mesas compridas, bancadas e luz de destaque.',
  'Pendentes de bancada': 'Peças individuais para bancadas, ilhas e cabeceiras, sozinhas ou em sequência.',
  'Cristal e vidro artístico': 'Peças-joia em cristal acrílico, vidro com bolhas e metal espelhado.',
  'Fibras naturais': 'Bambu e fibras trançadas para luz filtrada e ambientes acolhedores.',
  'Industrial e rústico': 'Cúpulas metálicas, telas aramadas, corda e lâmpadas de filamento aparentes.',
  'Infantil': 'Peças lúdicas para quartos de criança.',
};

const peAdd = (it, v) => JSON.stringify({
  id: it.slug + (v ? '-' + PE_SLUG(v.rot) : ''), nome: it.nome, variante: v ? v.rot : undefined,
  codigo: v && it.codigo.includes('·') ? (it.codigo.split('·').find((c) => c.toLowerCase().includes(v.rot.toLowerCase().slice(0, 4))) || it.codigo).replace(/\s*\(?(dourado|branco|preto|30 cm|50 cm)\)?\s*$/i, '').trim() : it.codigo,
  preco: v ? v.por : it.por, de: v ? v.de : it.de, url: `/pronta-entrega/${it.slug}/`, foto: `/pronta-entrega/fotos/${it.foto}`, max: it.ultima ? 1 : undefined,
});

function AddBtns({ it, small }) {
  const cls = small ? 'pe-add pe-add-sm' : 'btn pe-add';
  if (it.estoque === 'reposicao') return <a className={small ? 'pe-add pe-add-sm pe-enc' : 'btn'} href={peEnc(it)} target="_blank" rel="noopener">{small ? 'Encomendar' : 'Encomende para chegar o mais rápido possível'}</a>;
  if (it.estoque) return small ? null : <a className="btn" href={peParecida(it)} target="_blank" rel="noopener">Quero uma peça parecida</a>;
  if (it.variantes) return <div className="pe-adds">{it.variantes.map((v) => <button key={v.rot} type="button" className={cls} data-add={peAdd(it, v)}>{small ? '+ ' + v.rot : 'Adicionar · ' + v.rot}</button>)}</div>;
  return <button type="button" className={cls} data-add={peAdd(it)}>{small ? '+ Carrinho' : 'Adicionar ao carrinho'}</button>;
}

function PePrice({ it, big }) {
  const cls = big ? 'pe-price pe-big' : 'pe-price';
  if (it.variantes) return (
    <div className={cls}>{it.variantes.map((v) => (
      <p key={v.rot}><span className="pe-var">{v.rot}</span> {v.de && <s>{brl(v.de)}</s>} <b>{brl(v.por)}</b></p>
    ))}</div>
  );
  return <div className={cls}><p>{it.de && <s>{brl(it.de)}</s>} <b>{brl(it.por)}</b></p></div>;
}

function PeBadges({ it }) {
  return (
    <div className="pe-tags">
      {it.estoque && <span className="pe-tag pe-esg">{it.estoque === 'reposicao' ? 'Esgotado · aguardando reposição' : 'Esgotado'}</span>}
      {it.estoque ? null : it.superOferta ? <span className="pe-tag pe-hot">Super oferta</span> : (it.de || it.variantes) && <span className="pe-tag pe-off">Oferta</span>}
      {it.ultima && <span className="pe-tag pe-last">Última peça</span>}
      {it.autoral && <span className="pe-tag pe-aut">Assinada · Exclusiva</span>}
      {it.galeria && it.galeria.some((g) => /Acesa/.test(g.tipo)) && <span className="pe-tag pe-litag">Veja acesa</span>}
    </div>
  );
}

function PeCard({ it }) {
  return (
    <li className={it.estoque ? 'pe-card pe-off-stock' : 'pe-card'} data-q={`${it.nome} ${it.colecao} ${it.acabamento} ${it.codigo} ${it.desc}`.toLowerCase()}>
      <a href={`/pronta-entrega/${it.slug}/`}>
        <figure><img src={`/pronta-entrega/fotos/${it.foto}`} alt={`${it.nome}, ${it.desc.split('.')[0].toLowerCase()}`} width="720" height="720" loading="lazy" /></figure>
        <PeBadges it={it} />
        <h3>{it.nome}</h3>
        <p className="pe-med">{it.medidas.split(' · ')[0]}</p>
        <PePrice it={it} />
      </a>
      <AddBtns it={it} small />
    </li>
  );
}

const PE_JS = `(function(){var b=document.getElementById('pe-busca'),t=document.getElementById('pe-3d'),n=document.getElementById('pe-none');function f(){var q=(b.value||'').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').trim(),o=t&&t.checked,c=0;document.querySelectorAll('.pe-card').forEach(function(e){var s=e.getAttribute('data-q').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');var v=(!q||q.split(/\\s+/).every(function(w){return s.indexOf(w)>-1}))&&(!o||e.hasAttribute('data-3d'));e.hidden=!v;if(v)c++});document.querySelectorAll('.pe-sec').forEach(function(s){s.hidden=!s.querySelector('.pe-card:not([hidden])')});n.hidden=c>0}b.addEventListener('input',f);if(t)t.addEventListener('change',f)})();`;


function ArqBox() {
  return (
    <a className="pe-arqbox" href="/pronta-entrega/area-do-arquiteto/">
      <span className="chap-label">Para arquitetos</span>
      <strong>Blocos 3D para SketchUp, fichas técnicas e catálogo técnico em PDF</strong>
      <span>Todas as {PE_ITENS.length} peças da loja com bloco 3D para colocar no projeto do seu cliente. Acesse a Área do Arquiteto →</span>
    </a>
  );
}

function ArqBar() {
  return (
    <a className="pe-arqbar" href="/pronta-entrega/area-do-arquiteto/">
      <i className="pe-arqbar-ico" aria-hidden="true">3D</i><b>Arquiteto?</b> Blocos 3D para SketchUp e fichas técnicas <span>na Área do Arquiteto <em>→</em></span>
    </a>
  );
}

const PE_ARQ = {
  path: 'pronta-entrega/area-do-arquiteto/',
  crumb: 'Área do Arquiteto',
  parent: ['pronta-entrega/', 'Pronta entrega'],
  private: true,
  title: 'Área do Arquiteto: peças à pronta entrega e blocos 3D | Luzcor',
  desc: 'Peças à pronta entrega da Luzcor com ficha técnica e bloco 3D para SketchUp, para especificar no projeto do cliente.',
  body: () => (
    <Shell
      wide
      active="/pronta-entrega/area-do-arquiteto/"
      crumb="Área do Arquiteto"
      parent={['/pronta-entrega/', 'Pronta entrega']}
      kicker="Área do Arquiteto · pronta entrega"
      h1="Peças da loja prontas para o seu projeto"
      lead="Especifique no projeto do seu cliente a mesma luminária que está no showroom. Ficha técnica, código, preço e bloco 3D para SketchUp em todas as peças. Depois, envie o projeto e a Luzcor orça tudo junto, com o material elétrico."
    >
      <div className="p-cta pe-arqcta">
        <a className="btn" href="/pronta-entrega/catalogo-tecnico-luzcor-arquitetos.pdf" download>Catálogo técnico em PDF</a>
        <a className="btn btn-line" href="/orcamento-iluminacao-para-arquitetos/">Enviar projeto para orçamento</a>
        <a className="btn btn-line" href={WA('Olá, Luzcor! Sou arquiteto(a) e vim pela Área do Arquiteto.')} target="_blank" rel="noopener">WhatsApp</a>
      </div>
      <section className="pe-how">
        <div><b>1</b><p>Todas as peças têm <strong>bloco 3D Luzcor (.dae)</strong>: baixa direto daqui, sem cadastro e sem zip, um arquivo só. É modelado pela foto e nas medidas da ficha da peça.</p></div>
        <div><b>2</b><p>No SketchUp, entre em Arquivo › Importar › Collada (.dae). A origem do bloco é o ponto de fixação no teto.</p></div>
        <div><b>3</b><p>Envie o projeto para a Luzcor: a peça está na loja, pronta para entrega na obra.</p></div>
      </section>
      <div className="pe-tools">
        <input id="pe-busca" type="search" placeholder="Buscar: nome, código, acabamento…" aria-label="Buscar peça" />
      </div>
      <p className="pe-none" id="pe-none" hidden>Nenhuma peça encontrada.</p>
      {PE.colecoes.map((c) => (
        <section key={c} className="pe-sec" aria-label={c}>
          <h2>{c}</h2>
          <ul className="pe-arq">
            {PE_ITENS.filter((i) => i.colecao === c).map((it) => (
              <li key={it.slug} id={it.slug} className="pe-card pe-arow" data-q={`${it.nome} ${it.codigo} ${it.acabamento} ${it.colecao}`.toLowerCase()}>
                <a href={`/pronta-entrega/${it.slug}/`} className="pe-arow-img"><img src={`/pronta-entrega/fotos/${it.foto}`} alt={it.nome} width="720" height="720" loading="lazy" /></a>
                <div className="pe-arow-tx">
                  <h3><a href={`/pronta-entrega/${it.slug}/`}>{it.nome}</a>{it.codigo && <span>Cód. {it.codigo}</span>}</h3>
                  {it.assinatura && <p className="pe-arow-por">Peça assinada por {it.assinatura.autor}, exclusiva da Luzcor</p>}
                  <dl>
                    {it.medidas && <><dt>Medidas</dt><dd>{it.medidas}</dd></>}
                    <dt>Luz</dt><dd>{it.luz}</dd>
                    <dt>Acabamento</dt><dd>{it.acabamento}</dd>
                    {it.material && <><dt>Material</dt><dd>{it.material}</dd></>}
                    {it.tensao && <><dt>Elétrica</dt><dd>{it.tensao}</dd></>}
                  </dl>
                </div>
                <div className="pe-arow-side">
                  {it.estoque && <PeBadges it={{ estoque: it.estoque }} />}
                  <PePrice it={it} />
                  {it.bloco && <a className="btn pe-skpbtn" href={it.bloco} download={`luzcor-${it.slug}.dae`}>{it.blocoRot ? `Bloco 3D ${it.blocoRot} (.dae)` : 'Bloco 3D Luzcor (.dae)'}</a>}
                  {[2, 3, 4].filter((n) => it[`bloco${n}`]).map((n) => <a key={n} className="btn pe-skpbtn" href={it[`bloco${n}`]} download={`luzcor-${it.slug}-${it[`bloco${n}Rot`].replace(/\s+/g, '-')}.dae`}>{`Bloco 3D ${it[`bloco${n}Rot`]} (.dae)`}</a>)}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <script dangerouslySetInnerHTML={{ __html: PE_JS }} />
    </Shell>
  ),
};


const PE_CART = {
  path: 'carrinho/',
  crumb: 'Carrinho',
  private: true,
  title: 'Carrinho | Luzcor',
  desc: 'Seu carrinho na Luzcor: confira as peças, o total e envie o pedido pelo WhatsApp.',
  body: () => (
    <Shell
      wide
      loja
      crumb="Carrinho"
      kicker="Seu pedido"
      h1="Carrinho"
      lead="Confira as peças e o total. Ao enviar, o pedido chega completo no WhatsApp da loja, com os modelos, os códigos e os preços. A Luzcor confirma a disponibilidade, o frete e combina o pagamento com você."
    >
      <div className="cart-wrap">
        <div>
          <ul id="cart-root" className="cart-list" aria-live="polite"></ul>
          <div id="cart-empty" className="cart-empty" hidden>
            <p>Seu carrinho está vazio.</p>
            <a className="btn" href="/pronta-entrega/">Ver peças à pronta entrega</a>
          </div>
        </div>
        <form id="cart-form" className="cart-form" hidden>
          <p className="chap-label">Resumo</p>
          <p className="cart-total-l">Total</p>
          <p id="cart-total" className="cart-total"></p>
          <label>Seu nome<input name="nome" required autoComplete="name" /></label>
          <label>Cidade<input name="cidade" autoComplete="address-level2" placeholder="Ex.: Ponta Grossa" /></label>
          <fieldset><legend>Entrega</legend>
            <label className="opt"><input type="radio" name="entrega" value="Retirar na loja em Telêmaco Borba" defaultChecked /> Retirar na loja</label>
            <label className="opt"><input type="radio" name="entrega" value="Entregar no endereço / obra" /> Entregar no endereço ou na obra</label>
          </fieldset>
          <fieldset><legend>Forma de pagamento</legend>
            <label className="opt"><input type="radio" name="pagamento" value="Pix" defaultChecked /> Pix</label>
            <label className="opt"><input type="radio" name="pagamento" value="Cartão de crédito (parcelado)" /> Cartão de crédito</label>
            <label className="opt"><input type="radio" name="pagamento" value="Cartão de débito" /> Cartão de débito</label>
            <label className="opt"><input type="radio" name="pagamento" value="Combinar com a loja" /> Combinar com a loja</label>
          </fieldset>
          <label>Observação<textarea name="obs" rows="3" placeholder="Ex.: preciso para o dia 20, quero ver a peça acesa…"></textarea></label>
          <button className="btn cart-send" type="submit">Enviar pedido pelo WhatsApp</button>
          <p id="cart-sent" className="cart-sent" hidden>Pedido aberto no WhatsApp. É só tocar em enviar por lá.</p>
          <p className="cart-note">Estoque da loja, sujeito à disponibilidade. Os preços de oferta valem enquanto durarem as peças. Frete combinado no atendimento.</p>
          <button id="cart-clear" type="button" className="cart-clear">Esvaziar carrinho</button>
        </form>
      </div>
      <p className="pe-back"><a href="/pronta-entrega/">← Continuar escolhendo</a></p>
    </Shell>
  ),
};

const PE_INDEX = {
  path: 'pronta-entrega/',
  crumb: 'Pronta entrega',
  title: 'Lustres e pendentes à pronta entrega em Telêmaco Borba | Luzcor',
  desc: `${PE_DISP} lustres e pendentes à pronta entrega na Luzcor, com fotos, medidas e preço. Retire na loja em Telêmaco Borba ou receba na obra em Ponta Grossa e região.`,
  itemList: PE_ITENS.map((it) => ({ name: it.nome, path: `pronta-entrega/${it.slug}/` })),
  body: () => (
    <Shell
      wide
      loja
      active="/pronta-entrega/"
      crumb="Pronta entrega"
      kicker="Pronta entrega · iluminação decorativa"
      h1="Lustres e pendentes à pronta entrega"
      lead={`${PE_DISP} peças decorativas que estão na loja agora, com medidas e preço. Retire no showroom em Telêmaco Borba ou receba na obra em Ponta Grossa, Castro, Tibagi e em toda a região.`}
    >
      <nav className="pe-chips" aria-label="Coleções">
        {PE.colecoes.map((c) => <a key={c} href={`#${PE_SLUG(c)}`}>{c} <span>{PE_ITENS.filter((i) => i.colecao === c).length}</span></a>)}
      </nav>
      <div className="pe-tools">
        <input id="pe-busca" type="search" placeholder="Buscar: dourado, globo, cristal, código…" aria-label="Buscar peça" />
      </div>
      <p className="pe-none" id="pe-none" hidden>Nenhuma peça encontrada. <a href={WA('Olá, Luzcor! Procuro uma peça que não achei na pronta entrega:')} target="_blank" rel="noopener">Pergunte no WhatsApp</a>: pode estar chegando ou sair no ateliê.</p>
      <ArqBox />
      <p className="pe-note">Ofertas de dezembro: o valor riscado é o preço anterior. Estoque da loja, sujeito à disponibilidade. Clique na peça para ver a ficha completa.</p>
      {PE.colecoes.map((c) => (
        <section key={c} className="pe-sec" id={PE_SLUG(c)} aria-labelledby={'t-' + PE_SLUG(c)}>
          <h2 id={'t-' + PE_SLUG(c)}>{c}</h2>
          <p className="pe-intro">{PE_INTRO[c]}</p>
          <ul className="pe-grid">{PE_ITENS.filter((i) => i.colecao === c).map((it) => <PeCard key={it.slug} it={it} />)}</ul>
        </section>
      ))}
      <section className="p-destaque pe-end">
        <p className="chap-label">Catálogo completo</p>
        <h2>Leve o catálogo com você</h2>
        <p>Todas as peças com foto, medidas, código e preço, num PDF para mandar ao cliente ou levar para a obra.</p>
        <div className="p-cta">
          <a className="btn" href="/pronta-entrega/catalogo-luzcor-pronta-entrega.pdf" download>Baixar catálogo em PDF</a>
          <a className="btn btn-line" href="/atelie-luminarias-sob-medida/">Precisa de outra medida? Ateliê sob medida</a>
        </div>
      </section>
      <script dangerouslySetInnerHTML={{ __html: PE_JS }} />
      <ArqBar />
    </Shell>
  ),
};

const peProduct = (it) => {
  const outros = PE_ITENS.filter((o) => o.colecao === it.colecao && o.slug !== it.slug).slice(0, 4);
  const preco = it.variantes ? 'a partir de ' + brl(peMin(it)) : brl(it.por);
  return {
    path: `pronta-entrega/${it.slug}/`,
    crumb: it.nome,
    parent: ['pronta-entrega/', 'Pronta entrega'],
    title: it.estoque ? `${it.nome} · ${it.colecao} | Luzcor` : (`${it.nome} à pronta entrega · ${it.colecao} | Luzcor`.length > 68 ? `${it.nome} à pronta entrega | Luzcor` : `${it.nome} à pronta entrega · ${it.colecao} | Luzcor`),
    desc: (() => { const a = `${it.nome} por ${preco} na Luzcor. ${it.desc.split('. ')[0].replace(/\.$/, '')}.`; const b = it.estoque === 'reposicao' ? ' Esgotado, aceita encomenda.' : it.estoque ? ' Esgotado no momento.' : ' Pronta entrega em Telêmaco Borba e região.'; return (a + b).length <= 160 ? a + b : a.slice(0, 157).replace(/\s\S*$/, '') + '…'; })(),
    image: `pronta-entrega/fotos/${it.foto}`,
    product: it,
    body: () => (
      <Shell wide loja active="/pronta-entrega/" head={false} crumb={it.nome} parent={['/pronta-entrega/', 'Pronta entrega']}>
        <article className="pe-prod">
          <div className="pe-gal">
            <figure className="pe-photo"><img id="pe-main" src={`/pronta-entrega/fotos/${it.foto}`} alt={`${it.nome}: ${it.desc}`} width="720" height="720" /><figcaption id="pe-cap" hidden></figcaption></figure>
            {it.galeria && it.galeria.length > 0 && (
              <ul className="pe-thumbs" aria-label="Mais fotos">
                <li><button type="button" className="on" data-src={`/pronta-entrega/fotos/${it.foto}`} data-cap="" aria-label="Foto principal"><img src={`/pronta-entrega/fotos/${it.foto}`} alt="" width="80" height="80" /></button></li>
                {it.galeria.map((g) => (
                  <li key={g.f}><button type="button" data-src={`/pronta-entrega/galeria/${g.f}`} data-cap={g.tipo} aria-label={`Foto: ${g.tipo}`}><img src={`/pronta-entrega/galeria/${g.f}`} alt="" width="80" height="80" loading="lazy" />{/Acesa/.test(g.tipo) && <span className="pe-lit">Acesa</span>}</button></li>
                ))}
              </ul>
            )}
            {it.galeria && it.galeria.length > 0 && <p className="pe-galnote">{it.autoral ? 'Imagens 3D criadas a partir da peça da loja. Por ser confeccionada à mão, cada peça tem pequenas variações no couro e no macramê.' : 'Fotos de referência. A peça da loja pode ter pequenas variações de acabamento.'}</p>}
            {it.galeria && it.galeria.length > 0 && <script dangerouslySetInnerHTML={{ __html: "document.querySelectorAll('.pe-thumbs button').forEach(function(b){b.addEventListener('click',function(){var m=document.getElementById('pe-main'),c=document.getElementById('pe-cap');m.src=b.dataset.src;c.textContent=b.dataset.cap;c.hidden=!b.dataset.cap;document.querySelectorAll('.pe-thumbs button').forEach(function(x){x.classList.toggle('on',x===b)})})})" }} />}
          </div>
          <div>
            <p className="chap-label">{it.colecao}{it.estoque ? '' : ' · pronta entrega'}</p>
            <h1>{it.nome}</h1>
            {it.assinatura && <p className="pe-por">por <em>{it.assinatura.autor}</em></p>}
            <PeBadges it={it} />
            <p className="p-lead">{it.desc}</p>
            <PePrice it={it} big />
            <dl className="pe-spec">
              {it.codigo && <><dt>Código</dt><dd>{it.codigo}</dd></>}
              {it.medidas && <><dt>Medidas</dt><dd>{it.medidas}</dd></>}
              <dt>Luz</dt><dd>{it.luz}</dd>
              <dt>Acabamento</dt><dd>{it.acabamento}</dd>
              {it.material && <><dt>Material</dt><dd>{it.material}</dd></>}
              {it.potencia && <><dt>Potência</dt><dd>{it.potencia}</dd></>}
              {it.cabo && <><dt>Cabo</dt><dd>{it.cabo}</dd></>}
              {it.tensao && <><dt>Elétrica</dt><dd>{it.tensao}</dd></>}
              <dt>Entrega</dt><dd>{it.estoque === 'reposicao' ? 'Esgotado na loja, aguardando reposição. Encomende pelo WhatsApp: a Luzcor confirma o prazo e o valor.' : it.estoque ? 'Esgotado no momento.' : 'Pronta entrega: retire na loja em Telêmaco Borba ou receba na obra em Ponta Grossa e região.'}</dd>
            </dl>
            {it.sobre && <div className="pe-sobre"><h2>Sobre a peça</h2><p>{it.sobre}</p></div>}
            <div className="p-cta">
              <AddBtns it={it} />
              {!it.estoque && <a className="btn btn-line" href={WA(peMsg(it))} target="_blank" rel="noopener">Comprar só esta pelo WhatsApp</a>}
              <a className="btn btn-line" href={'https://wa.me/?text=' + encodeURIComponent(`${it.nome}, ${it.estoque ? '' : 'à pronta entrega '}na Luzcor: https://www.luzcor.com.br/pronta-entrega/${it.slug}/`)} target="_blank" rel="noopener">Enviar para alguém</a>
            </div>
            <a className="pe-arqlink" href={`/pronta-entrega/area-do-arquiteto/#${it.slug}`}>
              <b>É arquiteto?</b> {it.bloco ? 'Esta peça tem bloco 3D para SketchUp e ficha técnica completa' : 'Ficha técnica completa'} na Área do Arquiteto →
            </a>
            <p className="pe-back"><a href="/pronta-entrega/">← Ver todas as peças à pronta entrega</a></p>
          </div>
        </article>
        {it.assinatura && (
          <section className="pe-assina" aria-labelledby="assina-t">
            <img src={`/pronta-entrega/galeria/${it.assinatura.foto}`} alt={it.assinatura.alt} width="1200" height="1200" loading="lazy" />
            <div>
              <p className="chap-label">Peça assinada</p>
              <h2 id="assina-t">{it.nome}, por <em>{it.assinatura.autor}</em></h2>
              <p className="pe-assina-fr">{it.assinatura.frase}</p>
              <dl>
                <dt>Desenho</dt><dd>{it.assinatura.autor}</dd>
                <dt>Confecção</dt><dd>{it.assinatura.confeccao}</dd>
                <dt>Exclusividade</dt><dd>{it.assinatura.exclusividade}</dd>
              </dl>
            </div>
          </section>
        )}
        {outros.length > 0 && (
          <section className="pe-sec">
            <h2>Mais da coleção {it.colecao}</h2>
            <ul className="pe-grid">{outros.map((o) => <PeCard key={o.slug} it={o} />)}</ul>
          </section>
        )}
        <ArqBar />
      </Shell>
    ),
  };
};

export const PAGES = [...BASE, PE_INDEX, PE_ARQ, PE_CART, ...PE_ITENS.map(peProduct), REGIAO, GUIA, ...CIDADES.map(cidadePage)];

export { SITE };
