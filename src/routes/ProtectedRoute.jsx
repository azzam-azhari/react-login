import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { getToken } from '../utils/storage.js';

/**
 * Cek token dari storage.
 * Bila tidak ada → redirect ke /login
 */
export default function ProtectedRoute() {
  const location = useLocation();
  const hasToken = Boolean(getToken());

  if (!hasToken) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
