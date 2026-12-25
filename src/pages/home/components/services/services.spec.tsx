import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PROFILE } from '../../../../consts';
import { SERVICES } from '../../../../data/services';
import { Services } from './index';

describe('Services', () => {
  it('leva cada serviço para a landing e para o e-mail', () => {
    render(
      <MemoryRouter>
        <Services />
      </MemoryRouter>,
    );

    for (const service of SERVICES) {
      expect(
        screen.getByRole('heading', { level: 3, name: service.name }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: `Conhecer o ${service.name}` }),
      ).toHaveAttribute('href', service.to);
    }

    expect(
      screen.getByRole('link', { name: 'Falar comigo' }).getAttribute('href'),
    ).toMatch(new RegExp(`^mailto:${PROFILE.email}\\?subject=`));
  });
});
