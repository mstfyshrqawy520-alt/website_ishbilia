import type { MetadataRoute } from 'next';
import plots from '@/data/plots.json';

const BASE = 'https://websiteishbilia.vercel.app';

const pages: [string, number][] = [
  ['', 1],
  ['/projects', 0.9],
  ['/about', 0.8],
  ['/our-story', 0.8],
  ['/services', 0.8],
  ['/contact', 0.8],
  ['/our-process', 0.7],
  ['/portfolio', 0.7],
  ['/why-ishbilia', 0.7],
  ['/consultation', 0.7],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...pages.map(([path, priority]) => ({ url: `${BASE}${path}`, lastModified, priority })),
    ...Object.keys(plots).map((n) => ({ url: `${BASE}/projects/${n}`, lastModified, priority: 0.8 })),
  ];
}
