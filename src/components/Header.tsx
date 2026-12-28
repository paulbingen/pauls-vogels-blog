import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐦</span>
            <span className="text-xl font-bold text-gray-900">Pauls Vogels</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition">
              Home
            </Link>
            <Link href="/blog" className="text-gray-600 hover:text-gray-900 transition">
              Blog
            </Link>
            <Link href="/vogels" className="text-gray-600 hover:text-gray-900 transition">
              Pauls Vogels
            </Link>
            <Link href="/over" className="text-gray-600 hover:text-gray-900 transition">
              Over
            </Link>
          </nav>

          <Link
            href="/admin"
            className="text-sm text-gray-500 hover:text-gray-700 transition"
          >
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}
