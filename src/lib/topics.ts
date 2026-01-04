import { Topic, TopicCategory, CATEGORIES } from '@/types/content';

// Import all topics - add new topic imports here
import { electoralReform } from '@/content/topics/electoral-reform';
import { campaignFinance } from '@/content/topics/campaign-finance';
import { climateAction } from '@/content/topics/climate-action';

// Register all topics in this array
const allTopics: Topic[] = [
  electoralReform,
  campaignFinance,
  climateAction,
];

export function getAllTopics(): Topic[] {
  return allTopics.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return allTopics.find((topic) => topic.slug === slug);
}

export function getTopicsByCategory(category: TopicCategory): Topic[] {
  return allTopics
    .filter((topic) => topic.category === category)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getAllCategories(): TopicCategory[] {
  const categories = new Set(allTopics.map((topic) => topic.category));
  return Array.from(categories);
}

export function getCategoryInfo(category: TopicCategory) {
  return CATEGORIES[category];
}

export function getRelatedTopics(topic: Topic): Topic[] {
  if (!topic.relatedTopics) return [];
  return topic.relatedTopics
    .map((slug) => getTopicBySlug(slug))
    .filter((t): t is Topic => t !== undefined);
}

export function getAllTopicSlugs(): string[] {
  return allTopics.map((topic) => topic.slug);
}
