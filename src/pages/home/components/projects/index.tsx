import type { ReactNode } from 'react';
import { Animation } from '../../../../components/animation';
import { SectionTitle } from '../../../../components/section-title';
import { CARD_SLIDE } from '../../../../consts';
import { AppBroker } from './app-broker';
import { FreightLogin } from './freight-login';
import { GraphqlApiCodeFirst } from './graphql-code-first';
import { GraphqlApiSchemaFirst } from './graphql-schema-first';
import { Loveg } from './loveg';
import { Onboarding } from './onboarding';
import { ProductCard } from './product';
import { Store } from './store';
import { SwipeCards } from './swipe-cards';
import { PRODUCTS } from '../../../../data/products';

/**
 * Chave explícita em vez de `Component.name`: o minificador do build renomeia
 * as funções e derrubaria a identidade dos itens da lista.
 *
 * Os produtos próprios que estão no ar vêm primeiro e saem de
 * `data/products.ts`; os demais cards são escritos à mão.
 */
const CARDS: { id: string; element: ReactNode }[] = [
  ...PRODUCTS.map(product => ({
    id: product.slug,
    element: <ProductCard product={product} />,
  })),
  { id: 'store', element: <Store /> },
  { id: 'freight-login', element: <FreightLogin /> },
  { id: 'app-broker', element: <AppBroker /> },
  { id: 'loveg-v1-v2', element: <Loveg /> },
  { id: 'swipe-cards', element: <SwipeCards /> },
  { id: 'onboarding', element: <Onboarding /> },
  { id: 'graphql-schema-first', element: <GraphqlApiSchemaFirst /> },
  { id: 'graphql-code-first', element: <GraphqlApiCodeFirst /> },
];

export const Projects = () => {
  return (
    <section id="projects" className="flex min-h-screen items-center py-20">
      <div className="container mx-auto max-w-5xl px-6">
        <SectionTitle title="Cases e Projetos" />

        <div className="grid gap-8 lg:grid-cols-2">
          {CARDS.map(({ id, element }, index) => (
            <Animation
              key={id}
              x={index % 2 === 0 ? -CARD_SLIDE : CARD_SLIDE}
              once={true}
            >
              {element}
            </Animation>
          ))}
        </div>
      </div>
    </section>
  );
};
