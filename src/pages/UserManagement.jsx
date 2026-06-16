import React, { useState } from 'react';
import { getSession } from '../utils/auth';
import { getUsers, saveUsers } from '../utils/storage';
import UserRow from '../components/UserRow';
import { getAvatar } from '../components/Avatar';

/**
 * User management page — admin can create and delete users.
 * Rendered at '/users'.
 */
export default function UserManagement() {
  const session = getSession();
  const [users, setUsers] = useState(() => getUsers());

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  const clearForm = () => {
    setDisplayName('');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setFormError('');
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    setFormError('');

    if (!displayName.trim() || !username.trim() || !password || !confirmPassword) {
      setFormError('All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match');
      return;
    }

    if (username.trim().toLowerCase() === 'admin') {
      setFormError('Username "admin" is reserved');
      return;
    }

    const exists = users.some(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );
    if (exists) {
      setFormError('Username already exists');
      return;
    }

    const newUser = {
      id: crypto.randomUUID(),
      displayName: displayName.trim(),
      username: username.trim(),
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };

    const updated = [...users, newUser];
    saveUsers(updated);
    setUsers(updated);
    clearForm();
  };

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updated = users.filter((u) => u.id !== userId);
      saveUsers(updated);
      setUsers(updated);
    }
  };

  const hardCodedAdmin = {
    id: 'admin',
    displayName: 'Site Owner',
    username: 'admin',
    role: 'admin',
    createdAt: '2025-01-01T00:00:00.000Z',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Create User Form */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Create New User</h2>

        <form onSubmit={handleCreateUser}>
          {formError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label
                htmlFor="create-displayName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Display Name <span className="text-red-500">*</span>
              </label>
              <input
                id="create-displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Display Name"
                aria-required="true"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="create-username"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Username <span className="text-red-500">*</span>
              </label>
              <input
                id="create-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
                aria-required="true"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="create-password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password <span className="text-red-500">*</span>
              </label>
              <input
                id="create-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                aria-required="true"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="create-confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <input
                id="create-confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                aria-required="true"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Create User
          </button>
        </form>
      </div>

      {/* User List */}
      <h2 className="text-2xl font-bold mb-4">All Users</h2>

      <div className="space-y-3">
        <UserRow
          user={hardCodedAdmin}
          isHardCodedAdmin={true}
          currentUserId={session.userId}
          onDelete={() => {}}
        />

        {users.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            isHardCodedAdmin={false}
            currentUserId={session.userId}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
