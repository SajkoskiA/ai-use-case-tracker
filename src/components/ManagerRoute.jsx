import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ProtectedRoute from './ProtectedRoute'

// UX only: the database (RLS) is the real protection.
export default function ManagerRoute({ children }) {
  const { isManager } = useAuth()
  return (
    <ProtectedRoute>
      {isManager ? children : <Navigate to="/my-use-cases" replace />}
    </ProtectedRoute>
  )
}
