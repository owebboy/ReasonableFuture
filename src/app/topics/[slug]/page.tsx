import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTopicBySlug, getAllTopicSlugs, getRelatedTopics, getCategoryInfo } from '@/lib/topics';
import { generateTopicMetadata, generateJsonLd } from '@/lib/seo';
import { Section } from '@/components/ui/Section';
import { TopicCard } from '@/components/ui/TopicCard';
import { JsonLd } from '@/components/seo/JsonLd';

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllTopicSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return {};
  return generateTopicMetadata(topic);
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const categoryInfo = getCategoryInfo(topic.category);
  const relatedTopics = getRelatedTopics(topic);
  const jsonLd = generateJsonLd(topic);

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

  const colorClass = categoryColors[categoryInfo.color] || 'bg-gray-100 text-gray-800';

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <ol className="flex items-center space-x-2 text-gray-500">
              <li>
                <Link href="/" className="hover:text-gray-900">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/topics" className="hover:text-gray-900">
                  Topics
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">{topic.title}</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <Link
              href={`/categories/${topic.category}`}
              className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${colorClass}`}
            >
              {categoryInfo.name}
            </Link>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {topic.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {topic.description}
            </p>
          </header>

          {/* Summary */}
          <section className="bg-blue-50 rounded-xl p-6 mb-12">
            <h2 className="text-lg font-semibold text-blue-900 mb-3">Summary</h2>
            <p className="text-blue-800">{topic.content.summary}</p>
          </section>

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-red-50 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-red-900 mb-3">
                The Problem
              </h2>
              <p className="text-red-800">{topic.content.problem}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-green-900 mb-3">
                The Solution
              </h2>
              <p className="text-green-800">{topic.content.solution}</p>
            </div>
          </div>

          {/* Table of Contents */}
          {topic.content.sections.length > 0 && (
            <nav className="bg-gray-50 rounded-xl p-6 mb-12">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                In This Article
              </h2>
              <ul className="space-y-2">
                {topic.content.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Content Sections */}
          <div className="space-y-12 mb-12">
            {topic.content.sections.map((section) => (
              <Section key={section.id} section={section} />
            ))}
          </div>

          {/* Call to Action */}
          {topic.content.callToAction && (
            <section className="bg-gray-900 text-white rounded-xl p-8 mb-12">
              <h2 className="text-2xl font-bold mb-3">
                {topic.content.callToAction.title}
              </h2>
              <p className="text-gray-300 mb-6">
                {topic.content.callToAction.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {topic.content.callToAction.actions.map((action, index) => (
                  <a
                    key={index}
                    href={action.url || '#'}
                    className="inline-flex items-center px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                    {...(action.type === 'link'
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {action.label}
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Related Topics */}
          {relatedTopics.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Related Topics
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {relatedTopics.map((related) => (
                  <TopicCard key={related.slug} topic={related} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
