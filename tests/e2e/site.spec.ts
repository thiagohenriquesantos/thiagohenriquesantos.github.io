import { expect, test } from '@playwright/test';

const routes = [
  '/', '/about/', '/experience/', '/projects/', '/playground/', '/journal/', '/resume/', '/contact/',
  '/pt/', '/pt/about/', '/pt/experience/', '/pt/projects/', '/pt/playground/', '/pt/journal/', '/pt/resume/', '/pt/contact/',
];
const viewports = [320, 390, 768, 1440] as const;

for (const width of viewports) {
  test(`localized routes fit a ${width}px viewport without browser errors`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') pageErrors.push(message.text());
    });

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.ok(), `${route} should load`).toBeTruthy();
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${route.replaceAll('/', '\\/')}$`));
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
      await expect(page.locator('html')).toHaveAttribute('lang', route.startsWith('/pt') ? 'pt-BR' : 'en');
      const widthCheck = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
      expect(widthCheck.document, `${route} overflows at ${width}px`).toBeLessThanOrEqual(widthCheck.viewport);
    }
    expect(pageErrors).toEqual([]);
  });
}

test('mobile navigation opens and keyboard focus starts at skip link', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveAttribute('class', /skip-link/);
  await page.locator('summary[aria-label="Open navigation"]').click();
  await expect(page.locator('.mobile-menu-panel')).toBeVisible();
  await expect(page.locator('.mobile-menu-panel a', { hasText: 'Contact' })).toBeVisible();
});

test('language switch keeps the visitor on the equivalent page', async ({ page }) => {
  await page.goto('/pt/contact/');
  await page.getByRole('link', { name: 'Switch to English' }).click();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('theme switch updates the accessible pressed state', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle color theme' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('reduced motion preference is respected', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const durationMs = await page.locator('.project-card').first().evaluate((element) => {
    const duration = getComputedStyle(element).animationDuration;
    const value = Number.parseFloat(duration);
    return duration.endsWith('ms') ? value : value * 1000;
  });
  expect(durationMs).toBeLessThanOrEqual(0.1);
});

test('resume print button calls the browser print function', async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => { document.documentElement.dataset.printCalled = 'true'; };
  });
  await page.goto('/resume/');
  await page.getByRole('button', { name: 'Print / Save as PDF' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-print-called', 'true');
});

test('journal drafts stay out of listings and article routes', async ({ page, request }) => {
  await page.goto('/journal/');
  await expect(page.getByText('Monolith vs. Modular Monolith vs. Microservices: Understanding the Trade-offs')).toHaveCount(0);
  const response = await request.get('/journal/monolith-tradeoffs/');
  expect(response.status()).toBe(404);
});

test('external links use HTTPS and safe new-tab relations', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const links = page.locator('.site-shell a[target="_blank"]');
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', /^https:\/\//);
      await expect(link).toHaveAttribute('rel', /noreferrer/);
    }
  }
});

test('playground scenario controls and component selection work', async ({ page }) => {
  await page.goto('/playground/');
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Microservices' }).click();
  await expect(page.getByRole('button', { name: 'Microservices' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /API gateway/ }).click();
  await expect(page.locator('.component-details h2')).toContainText('API gateway');
});
