import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PROFILE } from '../../consts';
import {
  CLICKSPECTER,
  clickSpecterMailto,
  type ClickSpecterLang,
} from '../../data/clickspecter';
import ClickSpecter from './index';

const LANGS = Object.keys(CLICKSPECTER) as ClickSpecterLang[];

const renderLanding = (lang: ClickSpecterLang) =>
  render(
    <MemoryRouter>
      <ClickSpecter lang={lang} />
    </MemoryRouter>,
  );

describe.each(LANGS)('landing do ClickSpecter (%s)', lang => {
  const content = CLICKSPECTER[lang];

  it('mostra o título, os passos e o que está incluído', () => {
    renderLanding(lang);

    expect(
      screen.getByRole('heading', { level: 1, name: content.hero.title }),
    ).toBeInTheDocument();
    for (const { title } of content.steps.items) {
      expect(
        screen.getByRole('heading', { level: 3, name: title }),
      ).toBeInTheDocument();
    }
    for (const { title } of content.service.items) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
  });

  it('abre um e-mail pronto nos dois botões de contato', () => {
    renderLanding(lang);

    for (const name of [content.hero.cta, content.contact.cta]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute(
        'href',
        clickSpecterMailto(content),
      );
    }
    const url = new URL(clickSpecterMailto(content));
    expect(url.pathname).toBe(PROFILE.email);
    expect(url.searchParams.get('subject')).toBe(content.mail.subject);
  });

  it('aponta para o outro idioma e ajusta o idioma do documento', () => {
    document.documentElement.lang = 'pt-BR';
    const { unmount } = renderLanding(lang);

    expect(
      screen.getByRole('link', { name: content.switchTo.label }),
    ).toHaveAttribute('href', content.switchTo.path);
    expect(document.documentElement.lang).toBe(content.htmlLang);

    unmount();
    expect(document.documentElement.lang).toBe('pt-BR');
  });
});
