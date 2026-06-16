import React from 'react';
import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getPosts } from '../utils/storage';
import BlogCard from '../components/BlogCard';

/**
 * Home page — displays all blog posts in a responsive grid.
 * Rendered at '/blogs'.
 */
export default function Home() {
  const session = getSession();
  const posts = getPosts().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Blog Posts</h1>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-xl text-gray-500 mb-6">No posts yet</p>
          <Link
            to="/write"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Write your first post
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} currentUser={session} />
          ))}
        </div>
      )}
    </div>
  );
}
