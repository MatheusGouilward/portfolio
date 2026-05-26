import type { MetadataRoute } from 'next'
import { getPublishedWorks } from '@/lib/work'
import { getPublishedCrafts } from '@/lib/crafts'
import { getPublishedThoughts } from '@/lib/thoughts'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/work`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/craft`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/thoughts`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/now`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
  ]

  const workRoutes: MetadataRoute.Sitemap = getPublishedWorks().map((w) => ({
    url: `${base}/work/${w.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const craftRoutes: MetadataRoute.Sitemap = getPublishedCrafts().map((c) => ({
    url: `${base}/craft/${c.slug}`,
    lastModified: new Date(c.publishedAt),
    changeFrequency: 'monthly',
    priority: c.status === 'wip' ? 0.4 : 0.7,
  }))

  const thoughtRoutes: MetadataRoute.Sitemap = getPublishedThoughts().map((t) => ({
    url: `${base}/thoughts/${t.slug}`,
    lastModified: new Date(t.publishedAt),
    changeFrequency: 'monthly',
    priority: t.status === 'wip' ? 0.4 : 0.7,
  }))

  return [...staticRoutes, ...workRoutes, ...craftRoutes, ...thoughtRoutes]
}
