import { lazy, PropsWithChildren, Suspense, useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Divider } from './components/divider';
import { Footer } from './components/footer';
import { Navbar } from './components/navbar';
import { CASES, CODE_SAMPLES, LANDINGS, PROJECTS, ROUTES } from './consts';
import Home from './pages/home';

/**
 * Só a Home entra no bundle inicial. As páginas de case são documentos longos
 * que quase ninguém abre na primeira visita — carregá-las sob demanda tira
 * dezenas de KB do carregamento inicial.
 */
const Store = lazy(() => import('./pages/cases-projects/store-api'));
const AppBroker = lazy(() => import('./pages/cases-projects/app-broker'));
const FreightLogin = lazy(() => import('./pages/cases-projects/feight-login'));
const Loveg = lazy(() => import('./pages/cases-projects/loveg'));
const Product = lazy(() => import('./pages/cases-projects/product'));
const GraphQLApiSchemaFirst = lazy(
  () => import('./pages/cases-projects/graphql-schema-first'),
);
const GraphQLApiCodeFirst = lazy(
  () => import('./pages/cases-projects/graphql-code-first'),
);
const SwipeCards = lazy(() => import('./pages/code-samples/swipe-cards'));
const Onboarding = lazy(() => import('./pages/code-samples/onboarding'));
const ClickSpecter = lazy(() => import('./pages/clickspecter'));
const Cv = lazy(() => import('./pages/cv'));
const Articles = lazy(() => import('./pages/articles'));
const Article = lazy(() => import('./pages/articles/article'));
const NotFound = lazy(() => import('./pages/not-found'));

const Wrapper = ({ children }: PropsWithChildren) => {
  const location = useLocation();

  useLayoutEffect(() => {
    // Scroll to the top of the page when the route changes
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  return children;
};

const RouteFallback = () => (
  <div
    className="flex min-h-screen items-center justify-center"
    role="status"
    aria-live="polite"
  >
    <span className="loading loading-dots loading-lg text-primary" />
    <span className="sr-only">Carregando…</span>
  </div>
);

const LANDING_PATHS = Object.values(LANDINGS);

function App() {
  const { pathname } = useLocation();
  // As landings falam com quem não conhece o portfólio: trazem o próprio
  // cabeçalho e rodapé, no idioma da página.
  const isLanding = LANDING_PATHS.includes(pathname.replace(/\/+$/, ''));

  return (
    <>
      {!isLanding && <Navbar />}
      <Wrapper>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.CV} element={<Cv />} />
            <Route path={ROUTES.ARTICLES} element={<Articles />} />
            <Route path={`${ROUTES.ARTICLES}/:slug`} element={<Article />} />
            <Route
              path={LANDINGS.CLICKSPECTER}
              element={<ClickSpecter lang="en" />}
            />
            <Route
              path={LANDINGS.CLICKSPECTER_PT}
              element={<ClickSpecter lang="pt" />}
            />
            <Route path={CASES.STORE} element={<Store />} />
            <Route path={CASES.APP_BROKER} element={<AppBroker />} />
            <Route path={CASES.FREIGHT_LOGIN} element={<FreightLogin />} />
            <Route path={PROJECTS.LOVEG} element={<Loveg />} />
            <Route path={PROJECTS.PRODUCT} element={<Product />} />
            <Route path={CODE_SAMPLES.SWIPE_CARDS} element={<SwipeCards />} />
            <Route path={CODE_SAMPLES.ONBOARDING} element={<Onboarding />} />
            <Route
              path={CODE_SAMPLES.GQL_API_SCHEMA_FIRST}
              element={<GraphQLApiSchemaFirst />}
            />
            <Route
              path={CODE_SAMPLES.GQL_API_CODE_FIRST}
              element={<GraphQLApiCodeFirst />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Wrapper>
      {!isLanding && (
        <>
          <Divider />
          <Footer />
        </>
      )}
    </>
  );
}

export default App;
