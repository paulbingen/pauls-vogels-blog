import Link from 'next/link';
import PostCard from '@/components/PostCard';
import BirdCard from '@/components/BirdCard';
import { posts, birdNotes } from '@/data/sample-data';

export default function Home() {
  const recentPosts = posts.filter((p) => p.published).slice(0, 3);
  const recentBirds = birdNotes.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welkom bij Pauls Vogels
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Mijn persoonlijke blog over vogels spotten, fotografie en de prachtige Nederlandse natuur
        </p>
      </section>

      {/* Pauls Vogels Section */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">🐦 Pauls Vogels</h2>
            <p className="text-gray-600">Mijn laatste vogelwaarnemingen uit mijn notitieboek</p>
          </div>
          <Link
            href="/vogels"
            className="text-blue-600 hover:text-blue-800 font-medium transition"
          >
            Bekijk alle →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentBirds.map((bird) => (
            <BirdCard key={bird.id} bird={bird} />
          ))}
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Laatste blogposts</h2>
            <p className="text-gray-600">Mijn nieuwste verhalen en tips</p>
          </div>
          <Link
            href="/blog"
            className="text-blue-600 hover:text-blue-800 font-medium transition"
          >
            Alle posts →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
