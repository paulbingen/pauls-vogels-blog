'use client';

import { useState } from 'react';
import { posts, birdNotes, comments as allComments } from '@/data/sample-data';
import Link from 'next/link';

type Tab = 'posts' | 'vogels' | 'comments';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('posts');

  const pendingComments = allComments.filter((c) => !c.approved);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Beheer je blog content en instellingen</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">{posts.length}</div>
          <div className="text-sm text-gray-600">Blogposts</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">{birdNotes.length}</div>
          <div className="text-sm text-gray-600">Vogelnotities</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">{allComments.length}</div>
          <div className="text-sm text-gray-600">Reacties</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-orange-600">{pendingComments.length}</div>
          <div className="text-sm text-gray-600">Wachtend op goedkeuring</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('posts')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition ${
              activeTab === 'posts'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Blogposts
          </button>
          <button
            onClick={() => setActiveTab('vogels')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition ${
              activeTab === 'vogels'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Vogelnotities
          </button>
          <button
            onClick={() => setActiveTab('comments')}
            className={`py-2 px-1 border-b-2 font-medium text-sm transition ${
              activeTab === 'comments'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Reacties
            {pendingComments.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-orange-100 text-orange-800 text-xs rounded-full">
                {pendingComments.length}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'posts' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">Alle blogposts</h2>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
              + Nieuwe post
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {posts.map((post) => (
              <div key={post.id} className="p-4 flex justify-between items-center hover:bg-gray-50">
                <div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-medium text-gray-900 hover:text-blue-600"
                  >
                    {post.title}
                  </Link>
                  <div className="text-sm text-gray-500 mt-1">
                    {new Date(post.publishedAt).toLocaleDateString('nl-NL')} • {post.author}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      post.published
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {post.published ? 'Gepubliceerd' : 'Concept'}
                  </span>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">Bewerken</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'vogels' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">Vogelnotities (Evernote)</h2>
            <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition">
              🔄 Sync met Evernote
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {birdNotes.map((bird) => (
              <div key={bird.id} className="p-4 hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-gray-900">{bird.species}</h3>
                    <p className="text-sm text-gray-500 italic">{bird.scientificName}</p>
                    <div className="text-sm text-gray-600 mt-1">
                      📅 {new Date(bird.date).toLocaleDateString('nl-NL')} • 📍 {bird.location}
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm">Bewerken</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'comments' && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-900">Reacties modereren</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {allComments.map((comment) => {
              const post = posts.find((p) => p.id === comment.postId);
              return (
                <div key={comment.id} className="p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-sm text-gray-500 ml-2">
                        op {post?.title || 'Onbekende post'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          comment.approved
                            ? 'bg-green-100 text-green-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {comment.approved ? 'Goedgekeurd' : 'Wachtend'}
                      </span>
                      {!comment.approved && (
                        <>
                          <button className="text-green-600 hover:text-green-800 text-sm">
                            Keur goed
                          </button>
                          <button className="text-red-600 hover:text-red-800 text-sm">
                            Verwijder
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">{comment.content}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    {new Date(comment.createdAt).toLocaleDateString('nl-NL')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
