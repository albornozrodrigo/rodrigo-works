import {
  CalendarHeartIcon,
  HeartIcon,
  TrendingUpIcon,
  type LucideIcon,
} from 'lucide-react';

/**
 * Produtos próprios que estão no ar. Uma entrada aqui gera o card da home, a
 * página `/projects/<slug>` e o SEO dela — o mesmo esquema de `articles.ts`.
 *
 * Os números são conservadores e foram conferidos nos repositórios em
 * nov/2026. Ao atualizar, prefira arredondar para baixo.
 */

export interface ProductLink {
  label: string;
  href: string;
  kind: 'web' | 'android' | 'repo';
}

export interface ProductHighlight {
  title: string;
  body: string;
}

export interface Product {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Uma linha: o que é e para quem. Vai no card e no topo da página. */
  tagline: string;
  /** Descrição do card da home. */
  summary: string;
  /** Tecnologias em destaque no card (3 a 4). */
  badges: string[];
  role: string;
  period: string;
  links: ProductLink[];
  /** Parágrafos de abertura da página. */
  overview: string[];
  highlights: ProductHighlight[];
  stack: { layer: string; items: string }[];
  numbers: { value: string; label: string }[];
  /** Observação curta no rodapé da página (escopo, próximos passos). */
  note?: string;
  /** Link para uma página relacionada do próprio site. */
  related?: { label: string; to: string };
  /** Título curto da aba/SERP; o nome do site é acrescentado pelo <Seo>. */
  seoTitle: string;
  seoDescription: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'loveg',
    seoTitle: 'Loveg — app de relacionamento vegano',
    name: 'Loveg',
    icon: HeartIcon,
    tagline:
      'App de relacionamento para pessoas veganas e vegetarianas, na web e no Android.',
    summary:
      'Reescrita completa do Loveg, de volta ao ar em 2026. Monorepo com web em Next.js, app nativo em Expo, API em NestJS e backoffice, todos sobre o mesmo contrato tipado, com chat em tempo real, assinatura via Stripe com Pix e boleto, e CI/CD do commit à loja.',
    badges: ['Next.js', 'React Native', 'NestJS', 'Turborepo'],
    role: 'Fundador e lead developer',
    period: '2025 — atual',
    links: [
      { label: 'loveg.me', href: 'https://loveg.me', kind: 'web' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=me.loveg',
        kind: 'android',
      },
    ],
    overview: [
      'O Loveg é um app de relacionamento em que o estilo de vida vegano ou vegetariano é o ponto de partida da compatibilidade, e não um filtro escondido no perfil. A primeira versão foi ao ar em 2014 e reuniu casais que estão juntos até hoje. A v3 é uma reescrita do zero, que voltou ao ar em 2026 na web e no Android, em português, inglês e espanhol.',
      'Cuido do produto de ponta a ponta: arquitetura, back-end, web, app, infraestrutura e operação. O objetivo técnico da reescrita era que duas plataformas (web e nativo) e um backoffice evoluíssem juntos sem duplicar regra de negócio nem quebrar contrato entre front e back.',
    ],
    highlights: [
      {
        title: 'Monorepo tipado de ponta a ponta',
        body: 'Turborepo + pnpm com 4 apps (web, mobile, API e admin) e 9 pacotes compartilhados. A especificação OpenAPI que a API NestJS publica vira tipos com openapi-typescript e um cliente tipado com openapi-fetch, usado pela web e pelo app. Quando o contrato muda, o build quebra antes de chegar em produção.',
      },
      {
        title: 'Web e app nativo sobre a mesma base',
        body: 'A web em Next.js 16 (React Compiler e next-intl) e o app em Expo / React Native compartilham as regras de negócio (pacote dating-logic), o cliente da API e os design tokens. Os tokens têm uma saída para CSS e outra para o nativo.',
      },
      {
        title: 'Tempo real e recomendação',
        body: 'Chat com Socket.io e validação de match no gateway. O motor de recomendação trabalha com faixas de distância, cache em Redis e pré-cálculo em job. As notificações push saem de uma fila BullMQ.',
      },
      {
        title: 'Assinatura com meios de pagamento brasileiros',
        body: 'O Premium é vendido pelo Stripe Checkout com métodos automáticos, incluindo Pix e boleto. Como esses métodos confirmam o pagamento depois, a liberação acontece por webhook, e um cron expira os acessos concedidos manualmente.',
      },
      {
        title: 'Segurança e confiança',
        body: 'Login com passkeys (WebAuthn), moderação de fotos com Google Cloud Vision e rate limiting em Redis. No CI rodam varredura de segredos com gitleaks e pnpm audit, e as dependências vulneráveis ficam fixadas por overrides.',
      },
      {
        title: 'Operação de produto real',
        body: 'A API roda em imagem Docker de dois estágios no Railway, com a configuração versionada como código e migrations aplicadas no boot. O backup do MongoDB sai criptografado, tem o script testado no CI e um exercício de restauração. Sentry cobre API, web, admin e app, com regras de alerta versionadas, e os testes de carga com Artillery rodaram contra produção.',
      },
      {
        title: 'Testes em todas as camadas',
        body: 'Mais de 280 arquivos de testes unitários e de integração (Vitest, com mongodb-memory-server na API), 29 specs E2E com Playwright na web e fluxos Maestro no app.',
      },
    ],
    stack: [
      {
        layer: 'Web',
        items:
          'Next.js 16 · React 19 · TanStack Query · Zustand · TailwindCSS 4 · next-intl · Framer Motion',
      },
      {
        layer: 'Mobile',
        items:
          'Expo SDK 56 · React Native 0.85 · expo-router · Reanimated 4 · Firebase Messaging · EAS',
      },
      {
        layer: 'API',
        items:
          'NestJS 11 · MongoDB / Mongoose · Redis · BullMQ · Socket.io · Stripe · Swagger',
      },
      {
        layer: 'Infra',
        items:
          'Turborepo · Vercel · Railway · Docker · Sentry · GitHub Actions',
      },
    ],
    numbers: [
      { value: '4 + 9', label: 'apps e pacotes no monorepo' },
      { value: '280+', label: 'arquivos de teste' },
      { value: '3', label: 'idiomas' },
      { value: '~900', label: 'commits' },
    ],
    note: 'A versão para iOS está em desenvolvimento. O código é privado.',
    related: {
      label: 'A história do Loveg v1 / v2 (2014 — 2019)',
      to: '/projects/loveg-v1-v2',
    },
    seoDescription:
      'Case técnico do Loveg v3: app de relacionamento vegano no ar na web e no Android, com monorepo Turborepo, Next.js, Expo/React Native, NestJS, chat em tempo real e Stripe com Pix.',
  },
  {
    slug: 'swyllet',
    seoTitle: 'Swyllet — ranking explicável de FIIs',
    name: 'Swyllet',
    icon: TrendingUpIcon,
    tagline:
      'Shortlist explicável de fundos imobiliários para a decisão de aporte do mês.',
    summary:
      'Ranking de FIIs com score próprio, que se explica em linguagem simples, alimentado por um pipeline de dados públicos da CVM e da B3. Postgres com RLS fechado por padrão e testes que provam o isolamento entre usuários.',
    badges: ['Next.js', 'Supabase', 'Drizzle', 'ETL'],
    role: 'Criador e desenvolvedor',
    period: '2026 — atual',
    links: [
      { label: 'swyllet.com.br', href: 'https://swyllet.com.br', kind: 'web' },
    ],
    overview: [
      'O Swyllet é uma aplicação web para quem investe em fundos imobiliários (FIIs) como pessoa física. A proposta é chegar em minutos a uma shortlist defensável para o aporte do mês e saber o que mudou desde a última decisão.',
      'O ranking usa um score próprio, que compara cada fundo por percentil dentro do seu segmento e explica, em português claro, por que ele está naquela posição. Em volta disso há filtros customizados e critérios salvos, uma visão do que mudou entre períodos, um diário de decisões e carteiras.',
    ],
    highlights: [
      {
        title: 'Pipeline de dados públicos',
        body: 'Informes mensais e trimestrais da CVM, cotações COTAHIST da B3, eventos e comunicados do FNET. Cada fonte é validada por um contrato Zod na entrada, os registros são unidos por ISIN e as cargas são idempotentes, com locks de job. Tudo roda em GitHub Actions agendadas.',
      },
      {
        title: 'Um ranking que se explica',
        body: 'Percentis por segmento com exigência mínima de cobertura de dados, explicações geradas em texto e comparação entre períodos. A pessoa vê a nota e também o motivo dela.',
      },
      {
        title: 'Banco fechado por padrão, com prova',
        body: 'Row Level Security forçado no Postgres (Supabase): as tabelas de mercado não têm nenhuma policy, e cada usuário só lê e escreve as próprias linhas. Os testes de vazamento plantam um registro e exigem que o cliente público seja recusado. Afrouxar qualquer regra deixa a suíte vermelha.',
      },
      {
        title: 'CI que confere se a segurança foi testada',
        body: 'As suítes de RLS se desligam quando faltam credenciais, então um run verde podia escondê-las. Um script lê o relatório do Vitest e falha o build se alguma suíte obrigatória foi pulada.',
      },
      {
        title: 'Rotas privadas por padrão',
        body: 'O proxy do Next trata toda rota como privada, a menos que esteja numa allowlist, com uma checagem separada para o admin. Os redirects de login são blindados contra open redirect, e a URL do site vem do ambiente, nunca do header Host, para que um header forjado não sequestre o fluxo OAuth.',
      },
      {
        title: 'SEO guiado pelos dados',
        body: 'Cada FII tem uma página pública pré-renderizada, revalidada sob demanda quando o ETL carrega dados novos. O sitemap usa como data de modificação o mês de referência dos dados, e não a data do build.',
      },
      {
        title: 'Operação',
        body: 'Backup semanal criptografado, restaurado no mesmo job para provar que funciona. Health check agendado, preflight de lançamento e postmortems escritos para os incidentes.',
      },
    ],
    stack: [
      {
        layer: 'App',
        items:
          'Next.js 16 (App Router) · React 19 · TypeScript estrito · TailwindCSS 4 · shadcn/ui',
      },
      {
        layer: 'Dados',
        items: 'Supabase Postgres · Drizzle ORM · Zod · ETL em TypeScript',
      },
      {
        layer: 'Qualidade',
        items: 'Vitest · Playwright · axe-core',
      },
      {
        layer: 'Infra',
        items: 'Vercel (região São Paulo) · GitHub Actions · Sentry · Stripe',
      },
    ],
    numbers: [
      { value: '2.600+', label: 'casos de teste' },
      { value: '183', label: 'arquivos de teste' },
      { value: '11', label: 'workflows de CI e dados' },
      { value: '600+', label: 'commits' },
    ],
    note: 'A cobrança via Stripe já está implementada e testada, mas os planos pagos ainda não foram abertos. O código é privado.',
    seoDescription:
      'Case técnico do Swyllet: ranking explicável de FIIs em Next.js e Supabase, com pipeline de dados da CVM e B3, RLS testado contra vazamento e CI que garante que os testes de segurança rodaram.',
  },
  {
    slug: 'ciclo-livre',
    seoTitle: 'Ciclo Livre — app de ciclo menstrual open source',
    name: 'Ciclo Livre',
    icon: CalendarHeartIcon,
    tagline:
      'App de ciclo menstrual gratuito, sem anúncios, local-first e open source.',
    summary:
      'App Android em Expo / React Native que entrega de graça o que o segmento cobra por assinatura. Sem conta e sem servidor: os dados ficam num banco SQLCipher no próprio aparelho, com backup criptografado e IA opcional com a chave da própria usuária.',
    badges: ['React Native', 'Expo', 'SQLCipher', 'Open Source'],
    role: 'Criador e desenvolvedor',
    period: '2026 — atual',
    links: [
      {
        label: 'ciclo-livre.vercel.app',
        href: 'https://ciclo-livre.vercel.app',
        kind: 'web',
      },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=app.ciclolivre',
        kind: 'android',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/albornozrodrigo/ciclo-livre',
        kind: 'repo',
      },
    ],
    overview: [
      'O Ciclo Livre é um app Android para acompanhar o ciclo menstrual. Previsões, análises, relatório em PDF para levar à consulta, lembretes do período fértil, integração com o Health Connect e IA: tudo o que os apps do segmento cobram por assinatura é gratuito, sem anúncios e com código aberto (GPL-3.0).',
      'Dado de saúde reprodutiva é dado sensível, então a premissa é local-first: não existe conta, servidor nem analytics. Tudo fica em um banco criptografado no aparelho, e a privacidade foi tratada também na camada nativa do Android, não só na interface.',
    ],
    highlights: [
      {
        title: 'Banco criptografado, chave que não sai do aparelho',
        body: 'SQLite com SQLCipher e uma chave aleatória de 32 bytes guardada no armazenamento seguro do sistema. As mensagens de erro nunca incluem a chave. O schema evolui por 24 migrations escritas à mão.',
      },
      {
        title: 'Um bug de concorrência resolvido na raiz',
        body: 'As transações do expo-sqlite não são exclusivas: duas gravações simultâneas abririam um BEGIN dentro do outro, e o ROLLBACK de uma desfaria a outra. A variante exclusiva não serve, porque abre outra conexão sem a chave do SQLCipher. A solução foi uma fila de escrita por conexão.',
      },
      {
        title: 'Backup criptografado e versionado',
        body: 'AES-GCM com chave derivada por scrypt. Os parâmetros do KDF ficam gravados no arquivo, então backups antigos continuam abrindo enquanto os novos usam um custo maior com scrypt nativo (OpenSSL). Senha errada e arquivo corrompido devolvem o mesmo erro, para não dar pistas a quem tenta adivinhar.',
      },
      {
        title: 'Privacidade na camada nativa',
        body: 'Módulos Expo em Kotlin aplicam FLAG_SECURE (tela em branco nos apps recentes e captura de tela bloqueada) e trocam o ícone por versões discretas. Um config plugin tira os dados do Auto Backup do Android, e o app pode ser travado por biometria ou PIN.',
      },
      {
        title: 'IA com consentimento explícito',
        body: 'A IA usa a chave da própria usuária, e o app mostra o texto exato antes de enviá-lo à API. Todo texto passa por um único sanitizador (normalização NFKC, remoção de caracteres invisíveis e de controle) como defesa contra prompt injection.',
      },
      {
        title: 'Motor de previsão como domínio puro',
        body: 'A ovulação é estimada pelo calendário e refinada por temperatura basal e muco cervical, e cada previsão vem com um nível de confiança. Há regras para anticoncepcional hormonal, ciclos irregulares e menopausa, e um importador para o export do Clue, para quem quer migrar sem perder o histórico.',
      },
      {
        title: 'Site estático travado',
        body: 'CSP com connect-src ‘none’, HSTS e no-referrer. A política de privacidade do site é gerada a partir do mesmo arquivo TypeScript que o app exibe, então as duas nunca divergem.',
      },
    ],
    stack: [
      {
        layer: 'App',
        items:
          'Expo SDK 58 · React Native 0.88 (New Architecture) · React 19 + React Compiler · expo-router · NativeWind · Reanimated 4',
      },
      {
        layer: 'Dados e cripto',
        items:
          'expo-sqlite + SQLCipher · expo-secure-store · @noble/ciphers · react-native-quick-crypto',
      },
      {
        layer: 'Integrações',
        items:
          'Health Connect · Claude API (chave da usuária) · notificações locais · PDF',
      },
      {
        layer: 'Qualidade e build',
        items:
          'Jest · React Native Testing Library · EAS Build · Vercel (site)',
      },
    ],
    numbers: [
      { value: '900+', label: 'testes automatizados' },
      { value: '38', label: 'telas' },
      { value: '0', label: 'servidores' },
      { value: 'GPL-3.0', label: 'código aberto' },
    ],
    seoDescription:
      'Case técnico do Ciclo Livre: app Android open source de ciclo menstrual em Expo/React Native, local-first, com SQLCipher, backup AES-GCM e privacidade na camada nativa.',
  },
];

export const findProduct = (slug: string | undefined) =>
  PRODUCTS.find(product => product.slug === slug);

export const productPath = (slug: string) => `/projects/${slug}`;
