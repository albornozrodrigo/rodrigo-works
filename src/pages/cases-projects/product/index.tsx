import {
  ArrowRightIcon,
  CodeIcon,
  GlobeIcon,
  SmartphoneIcon,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Divider } from '../../../components/divider';
import { Seo } from '../../../components/seo';
import {
  findProduct,
  productPath,
  type ProductLink,
} from '../../../data/products';
import NotFound from '../../not-found';

const LINK_ICONS: Record<ProductLink['kind'], typeof GlobeIcon> = {
  web: GlobeIcon,
  android: SmartphoneIcon,
  repo: CodeIcon,
};

/**
 * Página de um produto próprio no ar. O conteúdo vem de `data/products.ts`;
 * aqui fica só a apresentação, no mesmo molde das páginas de case.
 */
export default function ProductPage() {
  const { slug } = useParams();
  const product = findProduct(slug);

  if (!product) return <NotFound />;

  const Icon = product.icon;

  return (
    <div className="bg-linear-to-br py-20 dark:from-indigo-950 dark:via-neutral-950 dark:to-indigo-950">
      <Seo
        title={product.seoTitle}
        description={product.seoDescription}
        path={productPath(product.slug)}
      />

      <div className="container mx-auto max-w-3xl px-6">
        <article className="text-base-content min-h-screen space-y-6">
          <header className="space-y-4">
            <span className="badge badge-success badge-sm">NO AR</span>
            <h1 className="flex items-center gap-3 text-4xl font-bold">
              <Icon className="text-success size-8" aria-hidden="true" />
              {product.name}
            </h1>
            <p className="text-xl leading-relaxed">{product.tagline}</p>
            <p className="text-sm opacity-70">
              {product.role} · {product.period}
            </p>

            <ul className="flex flex-wrap gap-3 pt-2" aria-label="Links">
              {product.links.map(link => {
                const LinkIcon = LINK_ICONS[link.kind];
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline btn-primary"
                    >
                      <LinkIcon className="size-4" aria-hidden="true" />
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </header>

          <Divider margin />

          <h2 className="text-2xl font-bold">Visão geral</h2>
          {product.overview.map(paragraph => (
            <p key={paragraph} className="leading-relaxed">
              {paragraph}
            </p>
          ))}

          <dl className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
            {product.numbers.map(({ value, label }) => (
              <div
                key={label}
                className="rounded-box flex flex-col-reverse border border-indigo-500/40 p-4 text-center"
              >
                <dt className="text-xs opacity-80">{label}</dt>
                <dd className="text-primary text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <Divider margin />

          <h2 className="text-2xl font-bold">Destaques técnicos</h2>
          <div className="space-y-8">
            {product.highlights.map(({ title, body }) => (
              <section key={title}>
                <h3 className="mb-2 text-xl font-bold">{title}</h3>
                <p className="leading-relaxed">{body}</p>
              </section>
            ))}
          </div>

          <Divider margin />

          <h2 className="text-2xl font-bold">Stack</h2>
          <dl className="space-y-3">
            {product.stack.map(({ layer, items }) => (
              <div key={layer} className="sm:flex sm:gap-4">
                <dt className="text-secondary shrink-0 font-semibold sm:w-40">
                  {layer}
                </dt>
                <dd className="leading-relaxed">{items}</dd>
              </div>
            ))}
          </dl>

          {product.note && (
            <p className="pt-6 text-sm italic opacity-80">{product.note}</p>
          )}

          {product.related && (
            <p className="pt-2">
              <Link
                to={product.related.to}
                className="link link-primary inline-flex items-center gap-2"
              >
                {product.related.label}
                <ArrowRightIcon className="size-4" aria-hidden="true" />
              </Link>
            </p>
          )}
        </article>
      </div>
    </div>
  );
}
