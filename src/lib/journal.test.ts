import { describe, expect, it } from 'vitest';
import { estimateReadingMinutes, formatPublicationDate, isPublicArticle } from './journal';

describe('journal helpers', () => {
  it('keeps drafts and future articles out of public output', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    expect(isPublicArticle({ status: 'draft' }, now)).toBe(false);
    expect(isPublicArticle({ status: 'published', publishedAt: new Date('2026-02-01T00:00:00Z') }, now)).toBe(false);
    expect(isPublicArticle({ status: 'published', publishedAt: new Date('2025-12-31T00:00:00Z') }, now)).toBe(true);
  });

  it('estimates prose reading time and formats dates for both locales', () => {
    expect(estimateReadingMinutes('one two three')).toBe(1);
    expect(estimateReadingMinutes(Array.from({ length: 440 }, () => 'word').join(' '))).toBe(2);
    expect(formatPublicationDate(new Date('2025-01-08T00:00:00Z'), 'en')).toContain('January');
    expect(formatPublicationDate(new Date('2025-01-08T00:00:00Z'), 'pt')).toContain('janeiro');
  });
});
