import Link from 'next/link';
import { TopicCategory, CategoryInfo } from '@/types/content';

interface CategoryCardProps {
  category: TopicCategory;
  info: CategoryInfo;
  topicCount: number;
}

const categoryBgColors: Record<string, string> = {
  blue: 'bg-blue-600 hover:bg-blue-700',
  green: 'bg-green-600 hover:bg-green-700',
  emerald: 'bg-emerald-600 hover:bg-emerald-700',
  purple: 'bg-purple-600 hover:bg-purple-700',
  yellow: 'bg-yellow-500 hover:bg-yellow-600',
  red: 'bg-red-600 hover:bg-red-700',
  orange: 'bg-orange-600 hover:bg-orange-700',
  indigo: 'bg-indigo-600 hover:bg-indigo-700',
};

export function CategoryCard({ category, info, topicCount }: CategoryCardProps) {
  const bgClass = categoryBgColors[info.color] || 'bg-gray-600 hover:bg-gray-700';

  return (
    <Link href={`/categories/${category}`}>
      <div
        className={`${bgClass} text-white rounded-lg p-6 transition-colors h-full flex flex-col`}
      >
        <h3 className="text-xl font-bold mb-2">{info.name}</h3>
        <p className="text-white/80 flex-1">{info.description}</p>
        <div className="mt-4 text-sm text-white/60">
          {topicCount} {topicCount === 1 ? 'topic' : 'topics'}
        </div>
      </div>
    </Link>
  );
}
