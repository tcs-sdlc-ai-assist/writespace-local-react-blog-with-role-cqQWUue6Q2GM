import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, savePosts, getUsers } from '../utils/storage';
import { getSession } from '../utils/auth';
import StatCard from '../components/StatCard';

/**
 * Admin dashboard page — overview of platform stats and recent posts.
 * Rendered at '/admin'.
 */
export default function AdminDashboard() {
  const session = getSession();
  const [posts, setPosts] = useState(() =>
    getPosts().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  );

  const users = getUsers();
  const recentPosts = posts.slice(0, 5);

  const handleDelete = (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updated = posts.filter((p) => p.id !== postId);
      savePosts(updated);
      setPosts(updated);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Gradient Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-12 px-4 rounded-2xl mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-indigo-100 mt-2">Manage your blog platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Posts"
          value={posts.length}
          icon="📝"
          color="bg-indigo-500"
        />
        <StatCard
          title="Total Users"
          value={users.length + 1}
          icon="👥"
          color="bg-violet-500"
        />
        <StatCard
          title="Admins"
          value={1}
          icon="👑"
          color="bg-amber-500"
        />
        <StatCard
          title="Regular Users"
          value={users.length}
          icon="📖"
          color="bg-emerald-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 mb-8 flex-wrap">
        <Link
          to="/write"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          Write New Post
        </Link>
        <Link
          to="/users"
          className="bg-violet-600 text-white px-6 py-2 rounded-lg hover:bg-violet-700 transition focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
        >
          Manage Users
        </Link>
      </div>

      {/* Recent Posts */}
      <h2 className="text-2xl font-bold mb-4">Recent Posts</h2>

      {recentPosts.length === 0 ? (
        <p className="text-gray-500">No posts yet.</p>
      ) : (
        <div className="space-y-3">
          {recentPosts.map((post) => {
            const formattedDate = new Date(post.createdAt).toLocaleDateString();
            return (
              <div
                key={post.id}
                className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center"
              >
                <div className="min-w-0">
                  <Link
                    to={`/blog/${post.id}`}
                    className="font-medium text-gray-800 hover:text-indigo-600 transition"
                  >
                    {post.title}
                  </Link>
                  <p className="text-sm text-gray-500">{formattedDate}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <Link
                    to={`/edit/${post.id}`}
                    className="text-indigo-600 hover:text-indigo-800 transition text-sm font-medium focus:outline-none focus:underline"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    className="text-red-600 hover:text-red-800 transition text-sm font-medium focus:outline-none focus:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
