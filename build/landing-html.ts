import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { PROFILE, SITE_URL } from '../src/consts/index.tsx';
import {
  CLICKSPECTER,
  CLICKSPECTER_OG_IMAGE,
  type ClickSpecterContent,
} from '../src/data/clickspecter.ts';

const LANDINGS = Object.values(CLICKSPECTER);

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Troca um trecho do `<head>` e quebra o build se ele não existir mais. */
const replaceOnce = (html: string, pattern: RegExp, replacement: string) => {
  if (!pattern.test(html)) {
    throw new Error(`landing-html: ${pattern} não está no index.html`);
  }
  // Função para que um "$" no texto não seja lido como grupo da regex.
  return html.replace(pattern, () => replacement);
};

const withHead = (html: string, landing: ClickSpecterContent) => {
  const title = escapeHtml(`${landing.seoTitle} — ${PROFILE.name}`);
  const description = escapeHtml(landing.seoDescription);
  const url = `${SITE_URL}${landing.path}`;

  const meta: [attribute: string, key: string, content: string][] = [
    ['name', 'description', description],
    ['property', 'og:site_name', 'ClickSpecter'],
    ['property', 'og:locale', landing.ogLocale],
    ['property', 'og:type', 'website'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:image', `${SITE_URL}${CLICKSPECTER_OG_IMAGE}`],
    ['name', 'twitter:card', 'summary_large_image'],
  ];

  const alternates = LANDINGS.map(
    ({ htmlLang, path }) =>
      `<link rel="alternate" hreflang="${htmlLang}" href="${SITE_URL}${path}" />`,
  ).join('\n    ');

  let result = replaceOnce(
    html,
    /<html lang="[^"]*"/,
    `<html lang="${landing.htmlLang}"`,
  );
  result = replaceOnce(
    result,
    /<title>[\s\S]*?<\/title>/,
    `<title>${title}</title>`,
  );
  result = replaceOnce(
    result,
    /<link\s+rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />\n    ${alternates}`,
  );
  for (const [attribute, key, content] of meta) {
    result = replaceOnce(
      result,
      new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`),
      `<meta ${attribute}="${key}" content="${content}" />`,
    );
  }
  return result;
};

/**
 * Grava um HTML por landing no fim do build.
 *
 * O site é uma SPA de um `index.html` só, então toda rota sai do servidor com o
 * título e a imagem do portfólio. O `<Seo>` corrige isso no navegador, mas a
 * prévia de um link no LinkedIn, no WhatsApp ou no Slack não executa
 * JavaScript, e a landing existe para ser enviada a outras pessoas.
 */
export const landingHtml = (): Plugin => {
  let outDir = '';
  let isSsr = false;

  return {
    name: 'landing-html',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
      isSsr = Boolean(config.build.ssr);
    },
    async writeBundle() {
      if (isSsr) return;

      const html = await readFile(resolve(outDir, 'index.html'), 'utf-8');
      for (const landing of LANDINGS) {
        const file = resolve(outDir, `${landing.path.slice(1)}.html`);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, withHead(html, landing));
      }
    },
  };
};
