import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import type { Locale } from '../content';
import { isPublicArticle } from '../lib/journal';

const pages = ['/', '/about/', '/experience/', '/projects/', '/playground/', '/journal/', '/resume/', '/contact/'] as const;

function escapeXml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

function renderUrl(loc: string, alternates: Partial<Record<Locale, string>>): string {
  const links = Object.entries(alternates)
    .map(([locale, href]) => `<xhtml:link rel="alternate" hreflang="${locale === 'pt' ? 'pt-BR' : 'en'}" href="${escapeXml(href)}"/>`)
    .join('');
  const defaultUrl = alternates.en ?? alternates.pt;
  const defaultLink = defaultUrl ? `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(defaultUrl)}"/>` : '';
  return `<url><loc>${escapeXml(loc)}</loc>${links}${defaultLink}</url>`;
}

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site URL is required to build the sitemap.');
  const urls = pages.flatMap((path) => {
    const en = new URL(path, site).toString();
    const pt = new URL(`/pt${path}`, site).toString();
    const alternates = { en, pt };
    return [renderUrl(en, alternates), renderUrl(pt, alternates)];
  });
  const articles = await getCollection('journal', (entry) => isPublicArticle(entry.data));
  const translations = new Map<string, Partial<Record<Locale, string>>>();
  for (const article of articles) {
    const localizedUrls = translations.get(article.data.routeSlug) ?? {};
    localizedUrls[article.data.locale] = new URL(`${article.data.locale === 'pt' ? '/pt' : ''}/journal/${article.data.routeSlug}/`, site).toString();
    translations.set(article.data.routeSlug, localizedUrls);
  }
  for (const localizedUrls of translations.values()) {
    for (const articleUrl of Object.values(localizedUrls)) {
      if (articleUrl) urls.push(renderUrl(articleUrl, localizedUrls));
    }
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
