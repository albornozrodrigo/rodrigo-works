import { test } from '@playwright/test';

for (const [name, width] of [
  ['m', 390],
  ['t', 640],
  ['d', 1280],
] as const) {
  test(`shots ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const [p, path] of [
      ['en', '/clickspecter'],
      ['pt', '/clickspecter/pt'],
    ]) {
      await page.goto(path);
      await page.waitForTimeout(600);
      await page.screenshot({ path: `shots/${p}-${name}.png`, fullPage: true });
    }
    await page.goto('/');
    await page.waitForTimeout(600);
    await page.screenshot({ path: `shots/top-${name}.png` });
    await page.locator('#services').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.locator('#services').screenshot({ path: `shots/home-${name}.png` });
  });
}
