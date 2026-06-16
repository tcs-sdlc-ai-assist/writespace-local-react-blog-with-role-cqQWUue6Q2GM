import React from 'react';
import PropTypes from 'prop-types';
import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/auth';

/**
 * Route guard component that protects child routes.
 * Redirects unauthenticated users to /login and unauthorized users to /blogs.
 * @param {object} props
 * @param {React.ReactNode} props.children - The protected content to render.
 * @param {string} [props.role] - Optional required role (e.g. 'admin'). If set, only users with this role may access.
 * @returns {JSX.Element}
 */
export default function ProtectedRoute({ children, role }) {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (role && session.role !== role) {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};
