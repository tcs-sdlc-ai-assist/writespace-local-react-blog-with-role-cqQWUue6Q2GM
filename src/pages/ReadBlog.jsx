import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getPosts, savePosts } from '../utils/storage';
import { getAvatar } from '../components/Avatar';

/**
 * ReadBlog page — displays a single blog post.
 * Rendered at '/blog/:id'.
 */
export default function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();
  const posts = getPosts();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-xl text-gray-500 mb-6">Post not found</p>
        <Link
          to="/blogs"
          className="text-indigo-600 hover:text-indigo-800 transition font-medium"
        >
          ← Back to all posts
        </Link>
      </div>
    );
  }

  const canModify =
    session &&
    (session.role === 'admin' || session.userId === post.authorId);

  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      const updated = getPosts().filter((p) => p.id !== post.id);
      savePosts(updated);
      navigate('/blogs');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        to="/blogs"
        className="text-indigo-600 hover:text-indigo-800 transition font-medium inline-block mb-6"
      >
        ← Back to all posts
      </Link>

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

      <div className="flex items-center gap-3 mb-2">
        {getAvatar(post.authorRole || 'user')}
        <span className="text-gray-600 font-medium">{post.authorName}</span>
      </div>

      <p className="text-sm text-gray-500 mb-8">{formattedDate}</p>

      <div className="prose max-w-none whitespace-pre-wrap text-gray-800 leading-relaxed">
        {post.content}
      </div>

      {canModify && (
        <div className="flex items-center gap-4 mt-10 pt-6 border-t border-gray-200">
          <Link
            to={`/edit/${post.id}`}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
