import { LANDINGS, PROFILE } from '../consts/index.tsx';

/**
 * Textos da landing do ClickSpecter, em inglês e português.
 *
 * Só entra aqui o que a ferramenta já faz, conferido no repositório dela em
 * dez/2026. Ainda não há versão hospedada, clientes nem preço publicado, então a
 * página não oferece cadastro, download ou depoimentos.
 *
 * O `build/landing-html.ts` também lê este arquivo, fora do navegador: mantenha
 * só dados, sem React nem ícones.
 */

export type ClickSpecterLang = 'en' | 'pt';

interface TextBlock {
  title: string;
  body: string;
}

export interface ClickSpecterContent {
  path: string;
  htmlLang: string;
  ogLocale: string;
  seoTitle: string;
  seoDescription: string;
  /** O outro idioma, no cabeçalho. */
  switchTo: { label: string; path: string; htmlLang: string };
  hero: {
    title: string;
    lead: string;
    cta: string;
    secondary: string;
    imageAlt: string;
    caption: string;
  };
  steps: { title: string; items: TextBlock[] };
  checks: { title: string; items: TextBlock[] };
  migration: TextBlock;
  service: { title: string; items: TextBlock[] };
  questions: { title: string; items: TextBlock[] };
  contact: { title: string; body: string; cta: string };
  mail: { subject: string; body: string };
  footer: { madeBy: string; trademarks: string };
}

export const CLICKSPECTER_OG_IMAGE = '/clickspecter-og.png';

export const CLICKSPECTER: Record<ClickSpecterLang, ClickSpecterContent> = {
  en: {
    path: LANDINGS.CLICKSPECTER,
    htmlLang: 'en',
    ogLocale: 'en_US',
    seoTitle: 'ClickSpecter: browser tests for web agencies',
    seoDescription:
      'Use a site once and ClickSpecter repeats every step in Chromium, Firefox and WebKit after every update. It runs on your own server, and I set it up for you.',
    switchTo: {
      label: 'Português',
      path: LANDINGS.CLICKSPECTER_PT,
      htmlLang: 'pt-BR',
    },
    hero: {
      title: 'Test every client site after every update',
      lead: 'Use the site once, and ClickSpecter repeats every step in Chromium, Firefox and WebKit. When something breaks, you see the step, the screen and the video. It runs on your own server, and I set it up for you.',
      cta: 'Ask for a demo',
      secondary: 'See how it works',
      imageAlt:
        'A finished run in ClickSpecter: seven steps that sign in and upload a file, each with its time and its screen, all passed.',
      caption: 'A finished run on the demo site that comes with the tool.',
    },
    steps: {
      title: 'How it works',
      items: [
        {
          title: 'Record',
          body: 'Open the site inside ClickSpecter and use it as a visitor would. Every click and every field becomes a step that you can edit. There is no browser extension to install.',
        },
        {
          title: 'Run',
          body: 'Run the test by hand after an update, on a schedule, or from your deploy with the command line or the API. Tests can be grouped in suites, with the browsers that each one needs.',
        },
        {
          title: 'See what broke',
          body: 'Each run keeps a screenshot of every step, a video and a Playwright trace. A message on Slack, Teams or Discord, or by email, tells you when a suite fails.',
        },
      ],
    },
    checks: {
      title: 'What a test can catch',
      items: [
        {
          title: 'A flow that stopped working',
          body: 'Sign-in, search, cart, contact form. The test stops at the step that failed and says why.',
        },
        {
          title: 'A layout that changed',
          body: 'The page, or one part of it, is compared with an image that you accepted. You see both, and the difference.',
        },
        {
          title: 'A problem in one browser only',
          body: 'The same test runs in Chromium, Firefox and WebKit, with the screen of a desktop, a phone or a tablet.',
        },
        {
          title: 'An accessibility problem',
          body: 'The page is checked with axe. You get the list of problems, the elements that have them and how to fix them.',
        },
        {
          title: 'A page that got slower',
          body: 'You set a limit for loading time, layout shift, requests or page weight, and the test fails above it.',
        },
        {
          title: 'An error that nobody sees',
          body: 'JavaScript errors and failed requests are listed on every run, even when the test passes.',
        },
      ],
    },
    migration: {
      title: 'Bring the tests you already have',
      body: 'ClickSpecter imports tests from Ghost Inspector and Selenium IDE. Before you save, it shows what was converted and lists every step that has no equivalent. And if you ever stop using it, your tests can be exported as Playwright code.',
    },
    service: {
      title: 'What I do for you',
      items: [
        {
          title: 'Installation',
          body: 'I install ClickSpecter on your server and leave it ready for your team to sign in.',
        },
        {
          title: 'Migration',
          body: 'I import your current tests, run them and give you a list of what needs a decision.',
        },
        {
          title: 'Support',
          body: 'I help when a test gives your team trouble, and I install the new versions.',
        },
      ],
    },
    questions: {
      title: 'Before you write',
      items: [
        {
          title: 'How much does it cost?',
          body: 'It depends on how many tests you want to move. Tell me, and you get the price before any work starts.',
        },
        {
          title: 'Is there a hosted version?',
          body: 'No. It runs on a server of yours that has Docker, so tests, passwords and recordings stay with you.',
        },
        {
          title: 'Can one installation hold all my clients?',
          body: 'Yes, organized in folders and tags. But everyone who signs in sees all of them, because there is no separation by client yet.',
        },
        {
          title: 'Does it test in Safari?',
          body: 'It tests in WebKit, the engine of Safari, on Linux. That is close to Safari on a Mac, but not identical.',
        },
      ],
    },
    contact: {
      title: 'Tell me how you test today',
      body: 'How many sites you look after and what you use to test them is enough to start. You can write in English, Portuguese or Spanish.',
      cta: 'Write to me',
    },
    mail: {
      subject: 'ClickSpecter demo',
      body: 'Hi Rodrigo,\n\nSites we look after:\nWhat we use to test them today:\n',
    },
    footer: {
      madeBy: 'Made by',
      trademarks:
        'Ghost Inspector, Selenium, Playwright and Safari are trademarks of their owners. ClickSpecter is not affiliated with any of them.',
    },
  },
  pt: {
    path: LANDINGS.CLICKSPECTER_PT,
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    seoTitle: 'ClickSpecter: testes de navegador para agências web',
    seoDescription:
      'Use o site uma vez e o ClickSpecter repete tudo em Chromium, Firefox e WebKit a cada atualização. Ele roda no seu servidor, e eu instalo para você.',
    switchTo: { label: 'English', path: LANDINGS.CLICKSPECTER, htmlLang: 'en' },
    hero: {
      title: 'Teste o site de cada cliente a cada atualização',
      lead: 'Use o site uma vez, e o ClickSpecter repete tudo em Chromium, Firefox e WebKit. Quando algo quebra, você vê o passo, a tela e o vídeo. Ele roda no seu servidor, e eu instalo para você.',
      cta: 'Pedir uma demonstração',
      secondary: 'Ver como funciona',
      imageAlt:
        'Uma execução terminada no ClickSpecter: sete passos que fazem login e enviam um arquivo, cada um com seu tempo e sua tela, todos aprovados.',
      caption:
        'Uma execução terminada, no site de demonstração que vem com a ferramenta. A interface é em inglês.',
    },
    steps: {
      title: 'Como funciona',
      items: [
        {
          title: 'Grave',
          body: 'Abra o site dentro do ClickSpecter e use como um visitante usaria. Cada clique e cada campo vira um passo que você pode editar. Não há extensão de navegador para instalar.',
        },
        {
          title: 'Execute',
          body: 'Rode o teste à mão depois de uma atualização, em horários marcados ou no seu deploy, pela linha de comando ou pela API. Os testes podem ser agrupados em suítes, com os navegadores de que cada uma precisa.',
        },
        {
          title: 'Veja o que quebrou',
          body: 'Cada execução guarda uma imagem de cada passo, um vídeo e um trace do Playwright. Uma mensagem no Slack, no Teams, no Discord ou por e-mail avisa quando uma suíte falha.',
        },
      ],
    },
    checks: {
      title: 'O que um teste encontra',
      items: [
        {
          title: 'Um fluxo que parou de funcionar',
          body: 'Login, busca, carrinho, formulário de contato. O teste para no passo que falhou e diz o motivo.',
        },
        {
          title: 'Um layout que mudou',
          body: 'A página, ou uma parte dela, é comparada com uma imagem que você aceitou. Você vê as duas e a diferença.',
        },
        {
          title: 'Um problema em um navegador só',
          body: 'O mesmo teste roda em Chromium, Firefox e WebKit, com a tela de um computador, celular ou tablet.',
        },
        {
          title: 'Um problema de acessibilidade',
          body: 'A página é verificada com o axe. Você recebe a lista de problemas, os elementos afetados e como corrigir.',
        },
        {
          title: 'Uma página que ficou lenta',
          body: 'Você define um limite para tempo de carga, deslocamento do layout, requisições ou peso da página, e o teste falha acima dele.',
        },
        {
          title: 'Um erro que ninguém vê',
          body: 'Erros de JavaScript e requisições que falharam aparecem em toda execução, mesmo quando o teste passa.',
        },
      ],
    },
    migration: {
      title: 'Traga os testes que você já tem',
      body: 'O ClickSpecter importa testes do Ghost Inspector e do Selenium IDE. Antes de salvar, ele mostra o que foi convertido e lista cada passo sem equivalente. E, se um dia você deixar de usar, seus testes podem ser exportados como código do Playwright.',
    },
    service: {
      title: 'O que eu faço por você',
      items: [
        {
          title: 'Instalação',
          body: 'Instalo o ClickSpecter no seu servidor e deixo tudo pronto para a sua equipe entrar.',
        },
        {
          title: 'Migração',
          body: 'Importo os seus testes atuais, executo cada um e entrego a lista do que precisa de uma decisão.',
        },
        {
          title: 'Suporte',
          body: 'Ajudo quando um teste der trabalho para a sua equipe e instalo as versões novas.',
        },
      ],
    },
    questions: {
      title: 'Antes de escrever',
      items: [
        {
          title: 'Quanto custa?',
          body: 'Depende de quantos testes você quer migrar. Me conte, e você recebe o preço antes de qualquer trabalho começar.',
        },
        {
          title: 'Existe uma versão hospedada?',
          body: 'Não. Ele roda em um servidor seu, com Docker, então testes, senhas e gravações ficam com você.',
        },
        {
          title: 'Uma instalação atende todos os meus clientes?',
          body: 'Sim, organizados em pastas e tags. Mas quem entra vê todos eles, porque ainda não há separação por cliente.',
        },
        {
          title: 'Ele testa no Safari?',
          body: 'Ele testa no WebKit, o motor do Safari, em Linux. É próximo do Safari de um Mac, mas não idêntico.',
        },
      ],
    },
    contact: {
      title: 'Me conte como você testa hoje',
      body: 'Para começar, basta dizer de quantos sites você cuida e o que usa para testá-los. Você pode escrever em português, inglês ou espanhol.',
      cta: 'Escrever para mim',
    },
    mail: {
      subject: 'Demonstração do ClickSpecter',
      body: 'Oi, Rodrigo!\n\nSites de que cuidamos:\nO que usamos para testar hoje:\n',
    },
    footer: {
      madeBy: 'Feito por',
      trademarks:
        'Ghost Inspector, Selenium, Playwright e Safari são marcas dos seus donos. O ClickSpecter não tem ligação com nenhum deles.',
    },
  },
};

export const clickSpecterMailto = ({ mail }: ClickSpecterContent) =>
  `mailto:${PROFILE.email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(
    // O padrão do mailto (RFC 6068) pede CRLF nas quebras de linha.
    mail.body.replace(/\n/g, '\r\n'),
  )}`;
