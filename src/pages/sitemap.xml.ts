import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicArticle } from '../lib/journal';

const pages = ['/', '/about/', '/experience/', '/projects/', '/playground/', '/journal/', '/resume/', '/contact/'] as const;

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('Astro site URL is required to build the sitemap.');
  const urls = pages.flatMap((path) => {
    const en = new URL(path, site).toString();
    const pt = new URL(`/pt${path}`, site).toString();
    return [
      `<url><loc>${en}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`,
      `<url><loc>${pt}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`,
    ];
  });
  const articles = await getCollection('journal', (entry) => isPublicArticle(entry.data));
  for (const article of articles) {
    const en = new URL(`/journal/${article.data.routeSlug}/`, site).toString();
    const pt = new URL(`/pt/journal/${article.data.routeSlug}/`, site).toString();
    urls.push(`<url><loc>${en}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`);
    urls.push(`<url><loc>${pt}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="pt-BR" href="${pt}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/></url>`);
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
