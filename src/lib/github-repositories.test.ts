import { describe, expect, it, vi } from 'vitest';
import { loadRepositoryMetadata } from './github-repositories';

describe('build-time GitHub metadata', () => {
  it('uses public GitHub URLs and languages when the API is available', async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify([
      { name: 'escala', html_url: 'https://github.com/thiagohenriquesantos/escala', language: 'Swift' },
      { name: 'lab-ds', html_url: 'https://github.com/thiagohenriquesantos/lab-ds', language: 'TypeScript' },
      { name: 'api_tinder', html_url: 'https://github.com/thiagohenriquesantos/api_tinder', language: 'Ruby' },
      { name: 'unreviewed-repo', html_url: 'https://github.com/thiagohenriquesantos/unreviewed-repo', language: 'Go' },
    ]), { status: 200 }));

    const repositories = await loadRepositoryMetadata(fetcher);

    expect(fetcher).toHaveBeenCalledOnce();
    expect(repositories.map((repository) => repository.slug)).toEqual(['escala', 'lab-ds', 'api_tinder']);
    expect(repositories.find((repository) => repository.slug === 'api_tinder')?.language).toBe('Ruby');
  });

  it('falls back to local curated metadata when GitHub cannot be reached', async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error('offline'));

    const repositories = await loadRepositoryMetadata(fetcher);

    expect(repositories.map((repository) => repository.slug)).toEqual(['escala', 'lab-ds', 'api_tinder']);
    expect(repositories.find((repository) => repository.slug === 'escala')?.language).toBe('Swift');
  });
});
