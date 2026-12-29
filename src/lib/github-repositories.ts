import fallback from '../data/github-repositories.json' with { type: 'json' };

export interface RepositoryMetadata {
  slug: string;
  htmlUrl: string;
  language: string;
}

interface GitHubRepositoryResponse {
  name: string;
  html_url: string;
  language: string | null;
}

type FetchLike = typeof fetch;
const apiUrl = 'https://api.github.com/users/thiagohenriquesantos/repos?type=owner&per_page=100';

/**
 * Called only by Astro page frontmatter during static generation. The generated
 * site receives resolved links and never makes GitHub API requests at runtime.
 */
export async function loadRepositoryMetadata(fetcher: FetchLike = fetch): Promise<RepositoryMetadata[]> {
  try {
    const response = await fetcher(apiUrl, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error(`GitHub metadata request failed (${response.status}).`);

    const remoteRepositories = await response.json() as GitHubRepositoryResponse[];
    const remoteBySlug = new Map(remoteRepositories.map((repository) => [repository.name, repository]));

    return fallback.repositories.map((local) => {
      const remote = remoteBySlug.get(local.slug);
      return {
        slug: local.slug,
        htmlUrl: remote?.html_url ?? local.htmlUrl,
        language: remote?.language ?? local.language,
      };
    });
  } catch {
    return fallback.repositories.map((local) => ({ ...local }));
  }
}

let cachedBuildMetadata: Promise<RepositoryMetadata[]> | undefined;

export function getBuildTimeRepositoryMetadata(): Promise<RepositoryMetadata[]> {
  cachedBuildMetadata ??= loadRepositoryMetadata();
  return cachedBuildMetadata;
}
