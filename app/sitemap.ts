// app/sitemap.ts
import type { MetadataRoute } from 'next';

const BASE = 'https://www.rahamgroupcoltd.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: {
    path: string;
    priority: number;
    changeFrequency: 'weekly' | 'monthly' | 'yearly';
  }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/projects', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/leadership', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/company-profile', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/news', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/subsidiaries/ayiikos-engineering', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/subsidiaries/alubol-mining', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/subsidiaries/hiba-general-trading', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/subsidiaries/mocha-enterprises', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/subsidiaries/rabbai-agro', priority: 0.85, changeFrequency: 'monthly' },
  ];

  return routes.map((r) => ({
    url: `${BASE}${r.path === '/' ? '' : r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}