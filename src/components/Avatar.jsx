import React from 'react';

/**
 * Returns a styled avatar JSX element based on the user role.
 * @param {string} role - The role of the user ('admin' or 'user').
 * @returns {JSX.Element} A styled span element with a role-specific emoji.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <span className="w-8 h-8 flex items-center justify-center text-sm rounded-full bg-violet-600 text-white">
        👑
      </span>
    );
  }

  return (
    <span className="w-8 h-8 flex items-center justify-center text-sm rounded-full bg-indigo-500 text-white">
      📖
    </span>
  );
}
