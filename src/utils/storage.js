/**
 * localStorage helpers for posts and users.
 *
 * Post shape:
 *   { id: string, title: string, content: string, createdAt: string(ISO), authorId: string, authorName: string }
 *
 * User shape:
 *   { id: string, displayName: string, username: string, password: string, role: 'admin'|'user', createdAt: string(ISO) }
 */

const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';

/**
 * Read all posts from localStorage.
 * @returns {Array<{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}>} Array of post objects, or [] on error.
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Save posts array to localStorage.
 * @param {Array<{id: string, title: string, content: string, createdAt: string, authorId: string, authorName: string}>} posts
 * @returns {void}
 */
export function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Read all users from localStorage.
 * @returns {Array<{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}>} Array of user objects, or [] on error.
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Save users array to localStorage.
 * @param {Array<{id: string, displayName: string, username: string, password: string, role: string, createdAt: string}>} users
 * @returns {void}
 */
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
