import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getPosts, savePosts } from '../utils/storage';

/**
 * WriteBlog page — create or edit a blog post.
 * Rendered at '/write' (create) and '/edit/:id' (edit).
 */
export default function WriteBlog() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const session = getSession();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const posts = getPosts();
      const post = posts.find((p) => p.id === id);

      if (!post) {
        navigate('/blogs');
        return;
      }

      if (session.role !== 'admin' && post.authorId !== session.userId) {
        navigate('/blogs');
        return;
      }

      setTitle(post.title);
      setContent(post.content);
    }
  }, [id, isEdit, navigate, session.role, session.userId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    if (isEdit) {
      const posts = getPosts();
      const updatedPosts = posts.map((p) =>
        p.id === id
          ? { ...p, title: title.trim(), content: content.trim() }
          : p
      );
      savePosts(updatedPosts);
      navigate(`/blog/${id}`);
    } else {
      const newPost = {
        id: crypto.randomUUID(),
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      };
      savePosts([newPost, ...getPosts()]);
      navigate(`/blog/${newPost.id}`);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        {isEdit ? 'Edit Post' : 'Write New Post'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
          >
            {error}
          </div>
        )}

        <div>
          <label htmlFor="post-title" className="sr-only">
            Post title
          </label>
          <input
            id="post-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            aria-required="true"
            aria-invalid={error && !title.trim() ? 'true' : undefined}
            className="w-full px-4 py-3 text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label htmlFor="post-content" className="sr-only">
            Post content
          </label>
          <textarea
            id="post-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your story..."
            aria-required="true"
            aria-invalid={error && !content.trim() ? 'true' : undefined}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none min-h-[300px] resize-y"
          />
          <p className="text-sm text-gray-500 text-right mt-1">
            {content.length}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            {isEdit ? 'Update' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="text-gray-600 hover:text-gray-800 transition focus:outline-none"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
