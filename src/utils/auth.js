/**
 * Session management helpers.
 *
 * Session shape:
 *   { userId: string, username: string, displayName: string, role: 'admin'|'user' }
 *
 * NOTE: Hard-coded admin credentials are NOT stored here.
 * They are checked in LoginPage.jsx. This module only manages
 * session read / write / clear via localStorage.
 */

const SESSION_KEY = 'writespace_session';

/**
 * Read the current session from localStorage.
 * @returns {{userId: string, username: string, displayName: string, role: string} | null} The session object, or null if absent or on error.
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Persist a session object to localStorage.
 * @param {{userId: string, username: string, displayName: string, role: string}} session
 * @returns {void}
 */
export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Remove the current session from localStorage.
 * @returns {void}
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
