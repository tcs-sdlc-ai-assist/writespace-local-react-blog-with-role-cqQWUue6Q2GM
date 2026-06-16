import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getPosts } from '../utils/storage';
import BlogCard from '../components/BlogCard';

/**
 * Public landing page rendered at '/'.
 * Redirects authenticated users to /blogs.
 * Shows hero, features, latest posts, and footer.
 */
export default function LandingPage() {
  const navigate = useNavigate();
  const [latestPosts, setLatestPosts] = useState([]);

  useEffect(() => {
    const session = getSession();
    if (session) {
      navigate('/blogs');
      return;
    }

    const posts = getPosts()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 3);
    setLatestPosts(posts);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold">WriteSpace</h1>
          <p className="text-xl mt-4 text-indigo-100">
            Your personal space to write, share, and discover stories.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-indigo-600"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4" aria-hidden="true">🔐</div>
              <h3 className="text-xl font-semibold mb-2">Role-Based Access</h3>
              <p className="text-gray-600">
                Secure role-based access control with admin and user roles.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4" aria-hidden="true">💾</div>
              <h3 className="text-xl font-semibold mb-2">Local Storage</h3>
              <p className="text-gray-600">
                All your data stays in your browser. No servers, no tracking.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
              <div className="text-4xl mb-4" aria-hidden="true">✨</div>
              <h3 className="text-xl font-semibold mb-2">Beautiful UI</h3>
              <p className="text-gray-600">
                Clean, modern interface built with Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Latest Posts</h2>
          {latestPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <BlogCard key={post.id} post={post} currentUser={null} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              No posts yet. Be the first to write!
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; 2025 WriteSpace. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800 rounded"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
