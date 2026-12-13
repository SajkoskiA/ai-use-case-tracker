import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import ManagerRoute from './components/ManagerRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MyUseCases from './pages/MyUseCases'
import Dashboard from './pages/Dashboard'
import Review from './pages/Review'

function RootRedirect() {
  const { session, loading } = useAuth()
  if (loading) return <p className="p-6 text-slate-600">Loading...</p>
  return <Navigate to={session ? '/my-use-cases' : '/login'} replace />
}

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/my-use-cases"
            element={
              <ProtectedRoute>
                <MyUseCases />
              </ProtectedRoute>
            }
          />
          <Route
            path="/review"
            element={
              <ManagerRoute>
                <Review />
              </ManagerRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ManagerRoute>
                <Dashboard />
              </ManagerRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
