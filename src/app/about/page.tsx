import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Reasonable Future and our mission to explore the sociopolitical changes needed for a better world.',
};

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
          About Reasonable Future
        </h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Reasonable Future is a resource for understanding the sociopolitical
            changes we must make to ensure a sustainable, equitable, and
            democratic future for all.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              We believe that meaningful change begins with understanding. Our
              mission is to provide clear, well-researched explanations of the
              challenges facing our society and the solutions that can address
              them. By making complex issues accessible, we hope to empower
              citizens to engage more effectively in the democratic process.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What We Cover</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our topics span the full range of sociopolitical issues, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>
                <strong>Governance & Democracy:</strong> Electoral reform, campaign
                finance, and making our political systems more representative.
              </li>
              <li>
                <strong>Economic Reform:</strong> Building a fairer economy that
                works for everyone, not just the wealthy few.
              </li>
              <li>
                <strong>Environment & Climate:</strong> Addressing the climate
                crisis and transitioning to a sustainable future.
              </li>
              <li>
                <strong>Technology & Privacy:</strong> Ensuring technology serves
                humanity rather than exploiting it.
              </li>
              <li>
                <strong>Education:</strong> Making quality education accessible
                to all.
              </li>
              <li>
                <strong>Healthcare:</strong> Achieving universal access to
                quality healthcare.
              </li>
              <li>
                <strong>Housing:</strong> Treating affordable housing as a right,
                not a privilege.
              </li>
              <li>
                <strong>Justice & Equity:</strong> Creating a fair and equitable
                society for everyone.
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h2>
            <p className="text-gray-700 leading-relaxed">
              We strive to present issues in a balanced, fact-based manner. For
              each topic, we explain the problem, explore potential solutions,
              and provide resources for further learning and action. We believe
              that progress comes from informed citizens who understand both the
              challenges and the possibilities.
            </p>
          </section>

          <section className="bg-blue-50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Get Involved</h2>
            <p className="text-blue-800 mb-6">
              Ready to learn more? Explore our topics and discover the changes
              that can help build a more reasonable future.
            </p>
            <Link
              href="/topics"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Topics
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
