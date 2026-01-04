import { MetadataRoute } from 'next';
import { getAllTopics, getAllCategories } from '@/lib/topics';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://reasonablefuture.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const topics = getAllTopics();
  const categories = getAllCategories();

  const topicUrls = topics.map((topic) => ({
    url: `${SITE_URL}/topics/${topic.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((category) => ({
    url: `${SITE_URL}/categories/${category}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/topics`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...topicUrls,
    ...categoryUrls,
  ];
}
