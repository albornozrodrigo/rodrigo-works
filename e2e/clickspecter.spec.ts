import { expect, test, type Locator } from '@playwright/test';

const overflow = (locator: Locator) =>
  locator.evaluate(element => element.scrollWidth - element.clientWidth);

test('vai da seção de serviços até a landing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Conhecer o ClickSpecter' }).click();

  await expect(page).toHaveURL('/clickspecter/pt');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Teste o site de cada cliente a cada atualização',
  );
  await expect(
    page.getByRole('navigation', { name: 'Navegação principal' }),
  ).toHaveCount(0);

  await page.getByRole('link', { name: 'Rodrigo Albornoz' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

test('troca o idioma da landing', async ({ page }) => {
  await page.goto('/clickspecter');
  await expect(page).toHaveTitle(/browser tests for web agencies/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');

  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL('/clickspecter/pt');
  await expect(page).toHaveTitle(/testes de navegador para agências web/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

/** Sem JavaScript, como faz quem monta a prévia de um link. */
for (const { path, lang, title } of [
  { path: '/clickspecter', lang: 'en', title: 'browser tests' },
  { path: '/clickspecter/pt', lang: 'pt-BR', title: 'testes de navegador' },
]) {
  test(`${path} já sai do servidor com o próprio título e imagem`, async ({
    request,
  }) => {
    const html = await (await request.get(path)).text();

    expect(html).toContain(`<html lang="${lang}"`);
    expect(html).toContain(`<title>ClickSpecter: ${title}`);
    expect(html).toContain(
      `<link rel="canonical" href="https://rodrigo-works.vercel.app${path}" />`,
    );
    expect(html).toContain('/clickspecter-og.png');
    expect(html).not.toContain('Portfólio');

    const image = await request.get('/clickspecter-og.png');
    expect(image.headers()['content-type']).toBe('image/png');
  });
}

for (const width of [360, 390, 640, 768, 1024, 1050, 1280, 1920]) {
  test(`nada passa da largura da tela em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });

    for (const path of ['/clickspecter', '/clickspecter/pt']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await overflow(page.locator('html')), path).toBeLessThanOrEqual(0);
    }

    await page.goto('/');
    // Sem rolar até os cards: eles ainda estão deslocados, à espera da animação.
    await expect(page.locator('#projects')).toBeAttached();
    expect(await overflow(page.locator('html')), '/').toBeLessThanOrEqual(0);
  });
}
