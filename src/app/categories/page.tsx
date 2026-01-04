import { Metadata } from 'next';
import { getAllCategories, getTopicsByCategory, getCategoryInfo } from '@/lib/topics';
import { CategoryCard } from '@/components/ui/CategoryCard';

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Explore topics by category to find the sociopolitical changes that matter most to you.',
};

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Categories</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore topics organized by category. Each category represents a key
            area where sociopolitical change is needed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {categories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No categories available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
