import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../consts';
import { Logo } from '../logo';

export const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.HOME;

  return (
    <header className="navbar absolute top-0 left-0 z-50 bg-transparent text-white">
      <div className="flex-1">
        <Link
          to={ROUTES.HOME}
          aria-label="rodrigo.works"
          className="ml-2 flex items-center transition-opacity duration-300 hover:opacity-80"
        >
          <Logo size={18} />
        </Link>
      </div>

      <nav className="flex-none" aria-label="Navegação principal">
        <ul className="menu menu-horizontal gap-1 px-1 text-sm">
          {isHome && (
            <>
              <li className="hidden sm:block">
                <a href="#about" className="hover:text-secondary">
                  Sobre
                </a>
              </li>
              <li className="hidden sm:block">
                <a href="#services" className="hover:text-secondary">
                  Serviços
                </a>
              </li>
              <li className="hidden sm:block">
                <a href="#skills" className="hover:text-secondary">
                  Stack
                </a>
              </li>
              <li className="hidden sm:block">
                <a href="#projects" className="hover:text-secondary">
                  Projetos
                </a>
              </li>
            </>
          )}
          <li>
            <Link to={ROUTES.ARTICLES} className="hover:text-secondary">
              Artigos
            </Link>
          </li>
          <li>
            <Link to={ROUTES.CV} className="hover:text-secondary">
              Currículo
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
