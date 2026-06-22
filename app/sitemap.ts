import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { templates } from '@/lib/templates';
import { tools } from '@/lib/tools';
import { articles } from '@/lib/articles';
import { categories } from '@/lib/categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${site.url}${path}`;

  const staticPaths = [
    '/', '/templates', '/tools', '/guides', '/resources', '/blog',
    '/pricing', '/about', '/contact', '/sitemap',
    '/privacy-policy', '/terms', '/disclaimer', '/cookie-policy', '/dmca',
  ];

  return [
    ...staticPaths.map((p) => ({
      url: url(p),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: p === '/' ? 1 : 0.7,
    })),
    ...categories.map((c) => ({
      url: url(`/templates/category/${c.slug}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...templates.map((t) => ({
      url: url(`/templates/${t.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...tools.map((t) => ({
      url: url(`/tools/${t.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: url(`/blog/${a.slug}`),
      lastModified: new Date(a.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
