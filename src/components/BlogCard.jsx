import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';

/**
 * A reusable blog post card component.
 * @param {object} props
 * @param {{ id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string, authorRole?: string }} props.post - The blog post object.
 * @param {{ userId: string, username: string, displayName: string, role: string } | null} props.currentUser - The current session object, or null if not logged in.
 * @param {function} [props.onNavigate] - Optional navigation callback.
 * @returns {JSX.Element}
 */
export default function BlogCard({ post, currentUser, onNavigate }) {
  const excerpt =
    post.content && post.content.length > 100
      ? `${post.content.substring(0, 100)}...`
      : post.content || '';

  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  const canEdit =
    currentUser &&
    (currentUser.role === 'admin' || currentUser.userId === post.authorId);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition border-l-4 border-indigo-500 p-5">
      <div className="flex items-start justify-between">
        <Link
          to={`/blog/${post.id}`}
          className="text-lg font-semibold text-gray-800 hover:text-indigo-600 transition"
          onClick={onNavigate}
        >
          {post.title}
        </Link>

        {canEdit && (
          <Link
            to={`/edit/${post.id}`}
            className="ml-2 text-gray-400 hover:text-indigo-600 transition"
            title="Edit post"
          >
            ✏️
          </Link>
        )}
      </div>

      <p className="mt-2 text-sm text-gray-600">{excerpt}</p>

      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          {getAvatar(post.authorRole || 'user')}
          <span className="font-medium text-gray-700">{post.authorName}</span>
        </div>
        <span>{formattedDate}</span>
      </div>
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string,
    createdAt: PropTypes.string.isRequired,
    authorId: PropTypes.string.isRequired,
    authorName: PropTypes.string.isRequired,
    authorRole: PropTypes.string,
  }).isRequired,
  currentUser: PropTypes.shape({
    userId: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    displayName: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
  }),
  onNavigate: PropTypes.func,
};
