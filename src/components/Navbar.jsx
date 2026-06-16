import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getSession, clearSession } from '../utils/auth';
import { getAvatar } from './Avatar';

/** Navigation links by role */
const NAV_LINKS = {
  admin: [
    { label: 'All Blogs', path: '/blogs' },
    { label: 'Write', path: '/write' },
    { label: 'Users', path: '/users' },
  ],
  user: [
    { label: 'All Blogs', path: '/blogs' },
    { label: 'Write', path: '/write' },
  ],
};

/**
 * Persistent header navbar for all authenticated pages.
 * Includes role-based navigation links, user dropdown, and mobile menu.
 * @returns {JSX.Element}
 */
export default function Navbar() {
  const session = getSession();
  const location = useLocation();
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const dropdownTriggerRef = useRef(null);

  const links = NAV_LINKS[session?.role] || NAV_LINKS.user;

  /** Close dropdown when clicking outside */
  const handleClickOutside = useCallback((event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target) &&
      dropdownTriggerRef.current &&
      !dropdownTriggerRef.current.contains(event.target)
    ) {
      setDropdownOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [handleClickOutside]);

  /** Close dropdown on Escape key */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };
    if (dropdownOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => document.removeEventListener('keydown', handleEsc);
  }, [dropdownOpen]);

  const handleLogout = () => {
    clearSession();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate('/');
  };

  /**
   * Returns the className string for a nav link based on active state.
   * @param {string} path - The link path to check against current location.
   * @returns {string}
   */
  const linkClass = (path) =>
    location.pathname === path
      ? 'text-indigo-600 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded px-2 py-1'
      : 'text-gray-600 hover:text-indigo-600 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded px-2 py-1';

  return (
    <nav
      className="sticky top-0 z-50 bg-white shadow-sm"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left — Logo */}
          <Link
            to="/blogs"
            className="text-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded"
          >
            WriteSpace
          </Link>

          {/* Center — Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={linkClass(link.path)}
                aria-current={location.pathname === link.path ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right — Avatar + dropdown (desktop) */}
          <div className="hidden md:flex items-center gap-3 relative">
            {session && (
              <>
                <div className="flex items-center gap-2">
                  {getAvatar(session.role)}
                  <span className="text-sm font-medium text-gray-700">
                    {session.displayName}
                  </span>
                </div>
                <button
                  ref={dropdownTriggerRef}
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="p-1 rounded hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                  aria-label="User menu"
                >
                  {/* Chevron down SVG icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-5 h-5 text-gray-500"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Dropdown menu */}
                {dropdownOpen && (
                  <div
                    ref={dropdownRef}
                    role="menu"
                    className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 top-full border border-gray-100"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-indigo-600 transition-colors focus:outline-none focus:bg-gray-100 focus:text-indigo-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              /* Close (X) SVG icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="w-6 h-6 text-gray-600"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              /* Hamburger SVG icon */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="w-6 h-6 text-gray-600"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden flex flex-col bg-white border-t border-gray-200">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-3 text-sm font-medium border-b border-gray-100 ${
                location.pathname === link.path
                  ? 'text-indigo-600 font-semibold bg-indigo-50'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              } transition-colors focus:outline-none focus:bg-indigo-50`}
              aria-current={location.pathname === link.path ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}

          {session && (
            <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
              {getAvatar(session.role)}
              <span className="text-sm font-medium text-gray-700">
                {session.displayName}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors focus:outline-none focus:bg-red-50"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
