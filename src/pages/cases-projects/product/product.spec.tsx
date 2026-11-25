import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { PRODUCTS, productPath } from '../../../data/products';
import ProductPage from './index';

const renderProduct = (slug: string) =>
  render(
    <MemoryRouter initialEntries={[`/projects/${slug}`]}>
      <Routes>
        <Route path="/projects/:slug" element={<ProductPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe('dados dos produtos', () => {
  it('não tem slug duplicado', () => {
    const slugs = PRODUCTS.map(product => product.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('não colide com a rota estática do Loveg v1/v2', () => {
    for (const product of PRODUCTS) {
      expect(productPath(product.slug)).not.toBe('/projects/loveg-v1-v2');
    }
  });

  it('só linka para fora por https', () => {
    for (const product of PRODUCTS) {
      for (const link of product.links) {
        expect(link.href).toMatch(/^https:\/\//);
      }
    }
  });
});

describe('página de produto', () => {
  it.each(PRODUCTS.map(product => [product.name, product]))(
    'renderiza %s com título, links e destaques',
    (_, product) => {
      renderProduct(product.slug);

      expect(
        screen.getByRole('heading', { level: 1, name: product.name }),
      ).toBeInTheDocument();

      for (const link of product.links) {
        const anchor = screen.getByRole('link', { name: link.label });
        expect(anchor).toHaveAttribute('href', link.href);
        expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
      }

      for (const highlight of product.highlights) {
        expect(
          screen.getByRole('heading', { level: 3, name: highlight.title }),
        ).toBeInTheDocument();
      }
    },
  );

  it('cai no 404 para slug inexistente', () => {
    renderProduct('nao-existe');

    expect(
      screen.queryByRole('heading', { level: 1, name: /Loveg|Swyllet/ }),
    ).not.toBeInTheDocument();
  });
});
