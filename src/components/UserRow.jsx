import React from 'react';
import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * A user row/card for admin user management.
 * @param {object} props
 * @param {{ id: string, displayName: string, username: string, role: string, createdAt: string }} props.user - The user object.
 * @param {function} props.onDelete - Callback invoked with user.id when delete is clicked.
 * @param {string} props.currentUserId - The ID of the currently logged-in user.
 * @param {boolean} props.isHardCodedAdmin - Whether this user is the hard-coded admin account.
 * @returns {JSX.Element}
 */
export default function UserRow({ user, onDelete, currentUserId, isHardCodedAdmin }) {
  const isSelf = user.id === currentUserId;
  const deleteDisabled = isHardCodedAdmin || isSelf;

  let deleteTitle = 'Delete user';
  if (isHardCodedAdmin) {
    deleteTitle = 'Cannot delete admin account';
  } else if (isSelf) {
    deleteTitle = 'Cannot delete yourself';
  }

  const roleBadgeClasses =
    user.role === 'admin'
      ? 'bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full text-xs font-medium'
      : 'bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full text-xs font-medium';

  const formattedDate = new Date(user.createdAt).toLocaleDateString();

  return (
    <div className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm">
      <div className="flex-shrink-0">{getAvatar(user.role)}</div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-800">{user.displayName}</span>
          <span className="text-gray-500 text-sm">@{user.username}</span>
          <span className={roleBadgeClasses}>{user.role}</span>
        </div>
        <div className="text-xs text-gray-400 mt-1">Joined {formattedDate}</div>
      </div>

      <button
        type="button"
        disabled={deleteDisabled}
        title={deleteTitle}
        onClick={() => !deleteDisabled && onDelete(user.id)}
        className={`px-3 py-1 rounded text-sm font-medium transition ${
          deleteDisabled
            ? 'text-red-300 cursor-not-allowed'
            : 'text-red-600 hover:bg-red-50 cursor-pointer'
        }`}
      >
        Delete
      </button>
    </div>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    displayName: PropTypes.string.isRequired,
    username: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  currentUserId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  isHardCodedAdmin: PropTypes.bool.isRequired,
};
