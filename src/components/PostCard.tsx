import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/blog/${post.slug}`}>
        <div className="p-6">
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('nl-NL', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>•</span>
            <span>{post.author}</span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition">
            {post.title}
          </h2>

          <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

          <div className="flex flex-wrap gap-2">
            {post.categories.map((cat) => (
              <span
                key={cat}
                className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
