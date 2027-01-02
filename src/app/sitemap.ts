import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE_URL = 'https://eluvix.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-30T00:00:00.000Z');
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  }> = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/os/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/permafrost/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/security/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/security/enterprise-hardening/', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/security/public-sector/', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/security/identity-and-apis/', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/eluvix/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/router/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/partners/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/architecture/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/docs/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/releases/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/demo/', priority: 0.7, changeFrequency: 'monthly' },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
