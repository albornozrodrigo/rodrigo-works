import { MailIcon } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/clickspecter/logo-on-dark.svg';
import runSteps from '../../assets/clickspecter/run-steps.png';
import run from '../../assets/clickspecter/run.png';
import { Divider } from '../../components/divider';
import { Seo } from '../../components/seo';
import { PROFILE, ROUTES } from '../../consts';
import {
  CLICKSPECTER,
  clickSpecterMailto,
  type ClickSpecterLang,
} from '../../data/clickspecter';

const HOW_IT_WORKS = 'how-it-works';

const SectionHeading = ({ children }: { children: string }) => (
  <h2 className="text-3xl leading-tight font-bold text-balance sm:text-4xl">
    {children}
  </h2>
);

/**
 * Landing do ClickSpecter. Os textos vêm de `data/clickspecter.ts`; aqui fica só
 * a apresentação, com as cores e a moldura do design system do portfólio.
 */
export default function ClickSpecter({ lang }: { lang: ClickSpecterLang }) {
  const content = CLICKSPECTER[lang];
  const { hero, steps, checks, migration, service, questions, contact } =
    content;
  const mailto = clickSpecterMailto(content);

  // Quem chega pela home já tem o <html lang="pt-BR"> do portfólio.
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = content.htmlLang;
    return () => {
      document.documentElement.lang = previous;
    };
  }, [content.htmlLang]);

  return (
    <div className="text-base-content bg-linear-to-br from-indigo-950 via-neutral-950 to-indigo-950">
      <Seo
        title={content.seoTitle}
        description={content.seoDescription}
        path={content.path}
        type="website"
      />

      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <img
          src={logo}
          width={241}
          height={34}
          alt="ClickSpecter"
          className="h-6 w-auto sm:h-7"
        />
        <Link
          to={content.switchTo.path}
          lang={content.switchTo.htmlLang}
          hrefLang={content.switchTo.htmlLang}
          className="btn btn-ghost btn-sm"
        >
          {content.switchTo.label}
        </Link>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-20 sm:pt-16">
          <h1 className="max-w-3xl text-4xl leading-tight font-bold text-balance sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{hero.lead}</p>
          <p className="mt-8 flex flex-wrap gap-3">
            <a href={mailto} className="btn btn-primary">
              <MailIcon className="size-4" aria-hidden="true" />
              {hero.cta}
            </a>
            <a
              href={`#${HOW_IT_WORKS}`}
              className="btn btn-outline hover:btn-secondary"
            >
              {hero.secondary}
            </a>
          </p>

          <figure className="mt-14">
            <div className="overflow-hidden rounded-xl border border-indigo-500 bg-indigo-950 shadow-xl">
              <div className="h-px w-full bg-linear-to-r from-transparent via-pink-500 to-violet-600" />
              {/* No celular a tela inteira ficaria ilegível: mostra só os passos. */}
              <picture>
                <source
                  media="(max-width: 639px)"
                  srcSet={runSteps}
                  width={361}
                  height={400}
                />
                <img
                  src={run}
                  width={1360}
                  height={790}
                  alt={hero.imageAlt}
                  fetchPriority="high"
                  className="h-auto w-full"
                />
              </picture>
            </div>
            <figcaption className="mt-4 text-sm opacity-80">
              {hero.caption}
            </figcaption>
          </figure>
        </section>

        <Divider />

        <section
          id={HOW_IT_WORKS}
          className="mx-auto max-w-6xl scroll-mt-8 px-6 py-20"
        >
          <SectionHeading>{steps.title}</SectionHeading>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.items.map(({ title, body }, index) => (
              <li key={title} className="border-t border-indigo-500 pt-6">
                <span
                  className="text-secondary font-mono text-sm"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <Divider />

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading>{checks.title}</SectionHeading>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {checks.items.map(({ title, body }) => (
              <div key={title}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="mt-2 max-w-prose leading-relaxed">{body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Divider />

        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading>{migration.title}</SectionHeading>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">
              {migration.body}
            </p>
          </div>
          <div className="rounded-xl border border-indigo-500 bg-indigo-950 p-6 sm:p-8">
            <h2 className="text-2xl font-bold">{service.title}</h2>
            <dl className="mt-6 space-y-5">
              {service.items.map(({ title, body }) => (
                <div key={title}>
                  <dt className="text-secondary font-semibold">{title}</dt>
                  <dd className="mt-1 leading-relaxed">{body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Divider />

        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading>{questions.title}</SectionHeading>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {questions.items.map(({ title, body }) => (
              <div key={title}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="mt-2 max-w-prose leading-relaxed">{body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-linear-to-tr from-violet-700 via-indigo-800 to-purple-700">
          <div className="mx-auto max-w-6xl px-6 py-20 text-white">
            <SectionHeading>{contact.title}</SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">
              {contact.body}
            </p>
            <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={mailto} className="btn btn-neutral">
                <MailIcon className="size-4" aria-hidden="true" />
                {contact.cta}
              </a>
              {/* Endereço à vista: nem todo mundo tem um programa de e-mail. */}
              <span className="break-all select-all">{PROFILE.email}</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl space-y-3 px-6 py-10 text-sm">
        <p>
          {content.footer.madeBy}{' '}
          <Link to={ROUTES.HOME} hrefLang="pt-BR" className="link">
            {PROFILE.name}
          </Link>
          , {PROFILE.city}.
        </p>
        <p className="max-w-prose opacity-80">{content.footer.trademarks}</p>
      </footer>
    </div>
  );
}
