export interface JournalStatus {
  status: 'draft' | 'published';
  publishedAt?: Date;
}

export function isPublicArticle(article: JournalStatus, now = new Date()): boolean {
  return article.status === 'published' && !!article.publishedAt && article.publishedAt <= now;
}

export function estimateReadingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatPublicationDate(date: Date, locale: 'en' | 'pt'): string {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-BR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}
