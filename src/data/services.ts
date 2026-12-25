import logo from '../assets/clickspecter/logo-on-dark.svg';
import runSteps from '../assets/clickspecter/run-steps.png';
import { LANDINGS } from '../consts';
import { CLICKSPECTER, clickSpecterMailto } from './clickspecter';

/**
 * Serviços oferecidos na home. Cada entrada vira um painel da seção
 * "Serviços", com link para a landing.
 */
export interface Service {
  slug: string;
  name: string;
  logo: { src: string; width: number; height: number };
  tagline: string;
  summary: string;
  /** O que está incluído. */
  includes: { title: string; body: string }[];
  image: { src: string; width: number; height: number; alt: string };
  to: string;
  mailto: string;
}

export const SERVICES: Service[] = [
  {
    slug: 'clickspecter',
    name: 'ClickSpecter',
    logo: { src: logo, width: 241, height: 34 },
    tagline: 'Testes automáticos de sites, no servidor da sua empresa',
    summary:
      'Você usa o site uma vez, e o ClickSpecter repete tudo em Chromium, Firefox e WebKit a cada atualização. Quando algo quebra, ele mostra o passo, a tela e o vídeo. Eu desenvolvi a ferramenta e cuido dela com a sua equipe.',
    includes: CLICKSPECTER.pt.service.items,
    image: {
      src: runSteps,
      width: 361,
      height: 400,
      alt: 'Lista de sete passos de um teste no ClickSpecter, todos aprovados, com o tempo de cada um.',
    },
    to: LANDINGS.CLICKSPECTER_PT,
    mailto: clickSpecterMailto(CLICKSPECTER.pt),
  },
];
