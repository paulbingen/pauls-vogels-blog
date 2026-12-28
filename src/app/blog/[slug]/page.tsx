import { notFound } from 'next/navigation';
import { getPostBySlug, getCommentsByPostId, posts } from '@/data/sample-data';
import CommentSection from '@/components/CommentSection';
import Link from 'next/link';

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const postComments = getCommentsByPostId(post.id);

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/blog"
        className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-8 inline-block"
      >
        ← Terug naar blog
      </Link>

      <header className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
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

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

        <div className="flex flex-wrap gap-2">
          {post.categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
            >
              {cat}
            </span>
          ))}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose prose-lg max-w-none mb-12">
        {post.content.split('\n').map((paragraph, index) => {
          if (paragraph.startsWith('## ')) {
            return (
              <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                {paragraph.replace('## ', '')}
              </h2>
            );
          }
          if (paragraph.startsWith('- ')) {
            return (
              <li key={index} className="ml-6 text-gray-700">
                {paragraph.replace('- ', '')}
              </li>
            );
          }
          if (paragraph.trim()) {
            return (
              <p key={index} className="text-gray-700 mb-4 leading-relaxed">
                {paragraph}
              </p>
            );
          }
          return null;
        })}
      </div>

      <CommentSection postId={post.id} initialComments={postComments} />
    </article>
  );
}
