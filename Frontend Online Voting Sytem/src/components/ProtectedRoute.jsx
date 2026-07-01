import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context'

export default function ProtectedRoute({ roles }) {
  const { isAuthenticated, user } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (roles?.length && !roles.includes(user?.role)) {
    return <Navigate to={user?.role === 'Voter' ? '/app/voter-dashboard' : '/app/dashboard'} replace />
  }

  return <Outlet />
}
