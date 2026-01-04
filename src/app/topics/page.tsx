import { Metadata } from 'next';
import { getAllTopics } from '@/lib/topics';
import { TopicCard } from '@/components/ui/TopicCard';

export const metadata: Metadata = {
  title: 'All Topics',
  description:
    'Explore all the sociopolitical changes we must make for a reasonable future.',
};

export default function TopicsPage() {
  const topics = getAllTopics();

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Topics</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the full range of sociopolitical changes needed to build a
            more reasonable, equitable, and sustainable future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>

        {topics.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No topics available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
