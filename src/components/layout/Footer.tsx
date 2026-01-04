import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">
              Reasonable<span className="text-blue-400">Future</span>
            </h3>
            <p className="text-gray-400 max-w-md">
              Exploring the sociopolitical changes we must make to ensure a
              reasonable, sustainable, and equitable future for all.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/topics" className="hover:text-white transition-colors">
                  All Topics
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/categories/governance"
                  className="hover:text-white transition-colors"
                >
                  Governance
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/economy"
                  className="hover:text-white transition-colors"
                >
                  Economy
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/environment"
                  className="hover:text-white transition-colors"
                >
                  Environment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Reasonable Future. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
