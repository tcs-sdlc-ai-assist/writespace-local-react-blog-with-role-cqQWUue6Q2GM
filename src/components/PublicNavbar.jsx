import React from 'react';
import { Link } from 'react-router-dom';
import { getSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/**
 * Sticky top navbar for public pages (/, /login, /register).
 * Shows guest links when no session exists, or an authenticated chip with
 * a dashboard CTA when a session is present.
 * @returns {JSX.Element}
 */
export default function PublicNavbar() {
  const session = getSession();

  const dashboardPath = session?.role === 'admin' ? '/admin' : '/blogs';

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-sm"
      aria-label="Public navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
        >
          WriteSpace
        </Link>

        {/* Right section */}
        <div className="flex items-center gap-4">
          {session ? (
            <>
              <div className="flex items-center gap-2">
                {getAvatar(session.role)}
                <span className="text-sm font-medium text-gray-700">
                  {session.displayName}
                </span>
              </div>
              <Link
                to={dashboardPath}
                className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded px-2 py-1"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
