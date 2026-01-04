import Link from 'next/link';
import { Topic, CATEGORIES } from '@/types/content';

interface TopicCardProps {
  topic: Topic;
}

const categoryColors: Record<string, string> = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  emerald: 'bg-emerald-100 text-emerald-800',
  purple: 'bg-purple-100 text-purple-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  red: 'bg-red-100 text-red-800',
  orange: 'bg-orange-100 text-orange-800',
  indigo: 'bg-indigo-100 text-indigo-800',
};

export function TopicCard({ topic }: TopicCardProps) {
  const categoryInfo = CATEGORIES[topic.category];
  const colorClass = categoryColors[categoryInfo.color] || 'bg-gray-100 text-gray-800';

  return (
    <Link href={`/topics/${topic.slug}`}>
      <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition-all h-full flex flex-col">
        <div className="flex-1">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${colorClass}`}
          >
            {categoryInfo.name}
          </span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{topic.title}</h3>
          <p className="text-gray-600">{topic.description}</p>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <span className="text-blue-600 font-medium text-sm">
            Read more &rarr;
          </span>
        </div>
      </article>
    </Link>
  );
}
