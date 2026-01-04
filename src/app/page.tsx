import Link from 'next/link';
import { getAllTopics, getAllCategories, getTopicsByCategory, getCategoryInfo } from '@/lib/topics';
import { TopicCard } from '@/components/ui/TopicCard';
import { CategoryCard } from '@/components/ui/CategoryCard';

export default function HomePage() {
  const topics = getAllTopics();
  const categories = getAllCategories();
  const featuredTopics = topics.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building a{' '}
              <span className="text-blue-300">Reasonable Future</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Exploring the sociopolitical changes we must make to ensure a
              sustainable, equitable, and democratic future for all. Together, we
              can understand the challenges we face and the solutions within our
              reach.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/topics"
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                Explore Topics
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Topics Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Topics
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start exploring the key changes needed for a better future.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTopics.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/topics"
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800"
            >
              View all topics &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dive deep into specific areas of sociopolitical change.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const info = getCategoryInfo(category);
              const topicCount = getTopicsByCategory(category).length;
              return (
                <CategoryCard
                  key={category}
                  category={category}
                  info={info}
                  topicCount={topicCount}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Understanding the issues is the first step. Explore our topics, share
            with others, and join the movement for meaningful change.
          </p>
          <Link
            href="/topics"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Exploring
          </Link>
        </div>
      </section>
    </div>
  );
}
