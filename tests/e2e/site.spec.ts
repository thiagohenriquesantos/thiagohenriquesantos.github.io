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

test('public pages have unique localized metadata, reciprocal alternates, and connected structured data', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    await page.goto(route);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(titles.has(title), `${route} has a duplicate title`).toBe(false);
    expect(descriptions.has(description ?? ''), `${route} has a duplicate description`).toBe(false);
    titles.add(title);
    descriptions.add(description ?? '');

    const locale = route.startsWith('/pt') ? 'pt' : 'en';
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    const englishPath = locale === 'en' ? route : route.replace(/^\/pt/, '') || '/';
    const portuguesePath = locale === 'pt' ? route : `/pt${route === '/' ? '/' : route}`;
    await expect(page.locator('html')).toHaveAttribute('lang', locale === 'pt' ? 'pt-BR' : 'en');
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', `https://portfolio.thiagocolman.com${englishPath}`);
    await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute('href', `https://portfolio.thiagocolman.com${portuguesePath}`);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', `https://portfolio.thiagocolman.com${englishPath}`);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/portfolio\.thiagocolman\.com\/images\/og-/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    expect(canonical).toBe(`https://portfolio.thiagocolman.com${route}`);

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}') as {
      '@graph': Array<{ '@type': string | string[]; '@id'?: string; mainEntity?: { '@id'?: string } }>;
    };
    const graph = jsonLd['@graph'];
    expect(graph.some((node) => node['@type'] === 'WebSite')).toBe(true);
    expect(graph.some((node) => node['@type'] === 'Person' && node['@id'] === 'https://portfolio.thiagocolman.com/about/#person')).toBe(true);
    const pageNode = graph.find((node) => node['@type'] === 'WebPage' || node['@type'] === 'ProfilePage');
    expect(pageNode).toBeDefined();
    if (route.endsWith('/about/')) {
      expect(pageNode?.['@type']).toBe('ProfilePage');
      expect(pageNode?.mainEntity?.['@id']).toBe('https://portfolio.thiagocolman.com/about/#person');
    }
    expect(graph.some((node) => node['@type'] === 'Article')).toBe(false);
  }
});

test('sitemap is valid XML with canonical localized routes and no drafts or redirect hostnames', async ({ page, request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.ok()).toBeTruthy();
  const xml = await response.text();
  const sitemap = await page.evaluate((source) => {
    const document = new DOMParser().parseFromString(source, 'application/xml');
    return {
      hasParserError: document.getElementsByTagName('parsererror').length > 0,
      urls: Array.from(document.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'url')).map((url) => ({
        loc: url.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')[0]?.textContent,
        alternates: Array.from(url.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link')).map((link) => ({
          lang: link.getAttribute('hreflang'),
          href: link.getAttribute('href'),
        })),
      })),
    };
  }, xml);
  expect(sitemap.hasParserError).toBe(false);
  expect(sitemap.urls).toHaveLength(16);
  expect(new Set(sitemap.urls.map(({ loc }) => loc)).size).toBe(16);
  expect(xml).not.toContain('monolith-tradeoffs');
  expect(xml).not.toContain('thiagocolman.com.br');
  for (const entry of sitemap.urls) {
    expect(entry.loc).toMatch(/^https:\/\/portfolio\.thiagocolman\.com\//);
    const alternateByLocale = Object.fromEntries(entry.alternates.map(({ lang, href }) => [lang, href]));
    const path = new URL(entry.loc ?? '').pathname;
    const englishPath = path.replace(/^\/pt/, '') || '/';
    const portuguesePath = path.startsWith('/pt/') ? path : `/pt${path === '/' ? '/' : path}`;
    expect(alternateByLocale.en).toBe(`https://portfolio.thiagocolman.com${englishPath}`);
    expect(alternateByLocale['pt-BR']).toBe(`https://portfolio.thiagocolman.com${portuguesePath}`);
    expect(alternateByLocale['x-default']).toBe(alternateByLocale.en);
  }
});

test('branded social images are public 1200 by 630 PNGs and the 404 page is noindex', async ({ page, request }) => {
  for (const image of ['/images/og-home-en.png', '/images/og-home-pt.png', '/images/og-default-en.png', '/images/og-default-pt.png']) {
    const response = await request.get(image);
    expect(response.ok(), `${image} should be served`).toBeTruthy();
    expect(response.headers()['content-type']).toContain('image/png');
    const bytes = await response.body();
    expect(bytes.readUInt32BE(16)).toBe(1200);
    expect(bytes.readUInt32BE(20)).toBe(630);
  }
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://portfolio.thiagocolman.com/images/og-home-en.png');
  await page.goto('/pt/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://portfolio.thiagocolman.com/images/og-home-pt.png');
  const response = await request.get('/route-that-does-not-exist/');
  expect(response.status()).toBe(404);
  expect(await response.text()).toContain('noindex,follow');
});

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

test('bilingual experience timelines show five companies and resumes include education and languages', async ({ page }) => {
  for (const [route, companies] of [
    ['/experience/', ['XP Inc.', 'D4Sign', 'Vindi', 'Banco Original', 'Integral Trust']],
    ['/pt/experience/', ['XP Inc.', 'D4Sign', 'Vindi', 'Banco Original', 'Integral Trust']],
  ] as const) {
    await page.goto(route);
    const timeline = page.getByRole('list', { name: route.startsWith('/pt') ? 'Experiência profissional' : 'Professional experience' });
    await expect(timeline.locator(':scope > .timeline-entry')).toHaveCount(5);
    for (const company of companies) await expect(timeline).toContainText(company);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /7\+ years|mais de 7 anos/);
    await expect.poll(async () => page.locator('script[type="application/ld+json"]').textContent()).toMatch(/7\+ years|mais de 7 anos/);
  }

  for (const [route, educationLabel, educationDescription, languagesLabel] of [
    ['/resume/', 'Education', 'Academic and professional education.', 'Languages'],
    ['/pt/resume/', 'Formação', 'Formação acadêmica e profissional.', 'Idiomas'],
  ] as const) {
    await page.goto(route);
    await expect(page.getByRole('heading', { name: educationLabel })).toBeVisible();
    const education = page.locator('.resume-section').filter({ has: page.getByRole('heading', { name: educationLabel }) });
    await expect(education).toContainText(educationDescription);
    await expect(page.getByRole('heading', { name: languagesLabel })).toBeVisible();
    const text = await page.locator('body').innerText();
    expect(text).not.toContain('thiagocolmandev@gmail.com');
    expect(text).not.toContain('+55 (11) 98821 9640');
    if (route.startsWith('/pt')) {
      await expect(education).toContainText('Graduação em Engenharia');
      await expect(education).toContainText('Engenharia de Segurança do Trabalho, Pós-graduação');
      await expect(education).toContainText('Programação de Computadores, 182');
      expect(education).not.toContainText(/182\s*(horas|hours)/i);
    }
  }
});

test('bilingual resumes show verified certifications with safe certificate links', async ({ page }) => {
  for (const [route, locale, section, verifyLabel, viewLabel] of [
    ['/resume/', 'en', 'Certifications', 'Verify Certificate', 'View Certificate'],
    ['/pt/resume/', 'pt', 'Certificações', 'Verificar certificado', 'Ver certificado'],
  ] as const) {
    await page.goto(route);
    const certifications = page.locator('.resume-section').filter({ has: page.getByRole('heading', { name: section }) });
    await expect(certifications.locator('.resume-certification')).toHaveCount(2);
    await expect(certifications).toContainText('AI Fluency: Framework & Foundations');
    await expect(certifications).toContainText('Anthropic Education');
    await expect(certifications).toContainText(locale === 'en' ? 'March 20, 2026' : '20 de março de 2026');
    await expect(certifications).toContainText('CS50x: Introduction to Computer Science');
    await expect(certifications).toContainText('Harvard University');
    await expect(certifications).toContainText('2026');
    const verifyLink = certifications.getByRole('link', { name: new RegExp(verifyLabel) });
    await expect(verifyLink).toHaveAttribute('href', 'https://verify.skilljar.com/c/n5ewb5ossfym');
    await expect(verifyLink).toHaveAttribute('target', '_blank');
    await expect(verifyLink).toHaveAttribute('rel', 'noopener noreferrer');
    const viewLink = certifications.getByRole('link', { name: new RegExp(viewLabel) });
    await expect(viewLink).toHaveAttribute('href', 'https://certificates.cs50.io/63d275e2-a234-4682-972d-01f3c8f918d8.pdf');
    await expect(viewLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(page.getByRole('heading', { name: locale === 'en' ? 'Education' : 'Formação' })).toBeVisible();
    await expect(page.locator('.resume-credentials')).toContainText('UNIVAG University');
    await expect(page.locator('.resume-credentials')).toContainText(locale === 'en' ? 'Computer Programming, 182' : 'Programação de Computadores, 182');
  }
});

test('bilingual journal pages link to both external blogs and the localized footer blog', async ({ page }) => {
  for (const [route, heading, description, englishLabel, portugueseLabel, footerLabel] of [
    ['/journal/', 'Also writing elsewhere', 'Explore more articles, technical insights and ideas on my personal blog.', 'English Blog', 'Blog em Português', 'Personal blog'],
    ['/pt/journal/', 'Também escrevo no meu blog', 'Explore outros artigos, reflexões técnicas e ideias no meu blog pessoal.', 'Blog em Inglês', 'Blog em Português', 'Blog pessoal'],
  ] as const) {
    await page.goto(route);
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect(page.getByText(description)).toBeVisible();
    const articleTitle = route.startsWith('/pt')
      ? 'Alta Performance no Front-end: Minha experiência construindo com Astro e React'
      : 'High Performance in Front-end: My Experience Building with Astro and React';
    const articleUrl = route.startsWith('/pt')
      ? 'https://thiagocolman.com/pt/posts/alta-performance-frontend-astro-react/'
      : 'https://thiagocolman.com/posts/high-performance-frontend-astro-react/';
    const curatedArticle = page.getByRole('link', { name: new RegExp(articleTitle) }).first();
    await expect(curatedArticle).toHaveAttribute('href', articleUrl);
    await expect(curatedArticle).toHaveAttribute('target', '_blank');
    await expect(curatedArticle).toHaveAttribute('rel', 'noopener noreferrer');
    for (const [label, url] of [[englishLabel, 'https://thiagocolman.com'], [portugueseLabel, 'https://thiagocolman.com.br']] as const) {
      const link = page.getByRole('link', { name: new RegExp(label) });
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toHaveAttribute('aria-label', /external website|site externo/i);
    }
    const footerLink = page.locator('.site-footer').getByRole('link', { name: new RegExp(footerLabel) });
    await expect(footerLink).toHaveAttribute('href', route.startsWith('/pt') ? 'https://thiagocolman.com.br' : 'https://thiagocolman.com');
    await expect(footerLink).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

test('journal drafts stay out of listings and article routes', async ({ page, request }) => {
  await page.goto('/journal/');
  await expect(page.getByText('Monolith vs. Modular Monolith vs. Microservices: Understanding the Trade-offs')).toHaveCount(0);
  const response = await request.get('/journal/monolith-tradeoffs/');
  expect(response.status()).toBe(404);
});

test('bilingual project catalogs include curated featured and additional repositories', async ({ page }) => {
  for (const [route, catalogHeading, demoLabel] of [
    ['/projects/', 'Additional projects', 'Demo'],
    ['/pt/projects/', 'Projetos adicionais', 'Demonstração'],
  ] as const) {
    await page.goto(route);
    await expect(page.getByRole('heading', { name: 'Escala' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Lab DS' })).toBeVisible();
    await expect(page.getByRole('heading', { name: catalogHeading })).toBeVisible();
    await expect(page.locator('.repository-catalog .project-card')).toHaveCount(9);
    for (const name of ['Amigo Secreto', 'Spotcode', 'API Tinder', 'Tinder Client', 'OneBitFood', 'OneBitFood API', 'ThBlog', 'ThiagoBot', 'Calendar React Rails']) {
      await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
    }
    const thBlog = page.locator('.repository-catalog .project-card').filter({ has: page.getByRole('heading', { name: 'ThBlog' }) });
    await expect(thBlog.getByRole('link', { name: demoLabel })).toHaveAttribute('href', 'https://thblog-seven.vercel.app');
    await expect(thBlog.getByRole('link', { name: /Repository: ThBlog|Repositório: ThBlog/ })).toHaveAttribute('href', 'https://github.com/thiagohenriquesantos/thblog');
  }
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
