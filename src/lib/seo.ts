import { Metadata } from 'next';
import { Topic } from '@/types/content';

const SITE_NAME = 'Reasonable Future';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://reasonablefuture.org';
const DEFAULT_DESCRIPTION =
  'Exploring the sociopolitical changes we must make to ensure a reasonable, sustainable, and equitable future for all.';

export function generateSiteMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_DESCRIPTION,
    keywords: [
      'political reform',
      'social change',
      'democracy',
      'sustainability',
      'equity',
      'future',
      'policy',
    ],
    authors: [{ name: SITE_NAME }],
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: SITE_URL,
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_NAME,
      description: DEFAULT_DESCRIPTION,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateTopicMetadata(topic: Topic): Metadata {
  const title = topic.title;
  const description = topic.description;
  const url = `${SITE_URL}/topics/${topic.slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function generateCategoryMetadata(categoryName: string, description: string): Metadata {
  return {
    title: categoryName,
    description,
    openGraph: {
      title: categoryName,
      description,
      type: 'website',
    },
  };
}

export function generateJsonLd(topic: Topic) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: topic.title,
    description: topic.description,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };
}
