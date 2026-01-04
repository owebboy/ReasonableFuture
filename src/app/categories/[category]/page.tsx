import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllCategories, getTopicsByCategory, getCategoryInfo } from '@/lib/topics';
import { generateCategoryMetadata } from '@/lib/seo';
import { TopicCard } from '@/components/ui/TopicCard';
import { TopicCategory, CATEGORIES } from '@/types/content';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!Object.keys(CATEGORIES).includes(category)) return {};
  const info = getCategoryInfo(category as TopicCategory);
  return generateCategoryMetadata(info.name, info.description);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  if (!Object.keys(CATEGORIES).includes(category)) {
    notFound();
  }

  const categoryKey = category as TopicCategory;
  const categoryInfo = getCategoryInfo(categoryKey);
  const topics = getTopicsByCategory(categoryKey);

  const categoryBgColors: Record<string, string> = {
    blue: 'from-blue-600 to-blue-800',
    green: 'from-green-600 to-green-800',
    emerald: 'from-emerald-600 to-emerald-800',
    purple: 'from-purple-600 to-purple-800',
    yellow: 'from-yellow-500 to-yellow-700',
    red: 'from-red-600 to-red-800',
    orange: 'from-orange-600 to-orange-800',
    indigo: 'from-indigo-600 to-indigo-800',
  };

  const bgClass = categoryBgColors[categoryInfo.color] || 'from-gray-600 to-gray-800';

  return (
    <div>
      {/* Header */}
      <section className={`bg-gradient-to-br ${bgClass} text-white py-16 lg:py-24`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 text-sm">
            <ol className="flex items-center space-x-2 text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>/</li>
              <li className="text-white font-medium">{categoryInfo.name}</li>
            </ol>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{categoryInfo.name}</h1>
          <p className="text-xl text-white/80 max-w-2xl">{categoryInfo.description}</p>
        </div>
      </section>

      {/* Topics */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Topics in {categoryInfo.name}
          </h2>

          {topics.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {topics.map((topic) => (
                <TopicCard key={topic.slug} topic={topic} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <p className="text-gray-500">
                No topics in this category yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
