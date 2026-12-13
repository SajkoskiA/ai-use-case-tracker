import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { session, profile, isManager, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/login')
  }

  return (
    <nav className="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-6 py-3">
      <Link to="/" className="font-bold text-slate-900">
        AI Use-Case Tracker
      </Link>
      {session && (
        <>
          <Link to="/my-use-cases" className="text-slate-700 hover:text-slate-900">
            My use cases
          </Link>
          {isManager && (
            <>
              <Link to="/review" className="text-slate-700 hover:text-slate-900">
                Review
              </Link>
              <Link to="/dashboard" className="text-slate-700 hover:text-slate-900">
                Dashboard
              </Link>
            </>
          )}
          <span className="ml-auto text-sm text-slate-600">
            {profile?.full_name || session.user.email}
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded bg-slate-800 px-3 py-1 text-sm text-white hover:bg-slate-700"
          >
            Log out
          </button>
        </>
      )}
    </nav>
  )
}
