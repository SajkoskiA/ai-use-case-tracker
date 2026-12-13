import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const linkClass = ({ isActive }) =>
  `rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
    isActive ? 'bg-violet-100 text-violet-700' : 'text-slate-600 hover:bg-white hover:text-slate-900'
  }`

function initials(name) {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || '?'
  )
}

export default function Navbar() {
  const { session, profile, isManager, signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate('/login')
  }

  const displayName = profile?.full_name || session?.user.email || ''

  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
        <Link to="/" className="mr-3 flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 text-lg text-white shadow-md shadow-violet-500/30">
            ✦
          </span>
          <span className="hidden sm:inline">
            AI Use-Case <span className="gradient-text">Tracker</span>
          </span>
        </Link>

        {session && (
          <>
            <NavLink to="/my-use-cases" className={linkClass}>
              My use cases
            </NavLink>
            {isManager && (
              <>
                <NavLink to="/review" className={linkClass}>
                  Review
                </NavLink>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
              </>
            )}

            <div className="ml-auto flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-xs font-bold text-white">
                  {initials(displayName)}
                </span>
                <span className="hidden text-sm font-medium text-slate-700 sm:inline">
                  {displayName}
                  {isManager && (
                    <span className="ml-2 rounded-full bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-700">
                      Manager
                    </span>
                  )}
                </span>
              </div>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Log out
              </button>
            </div>
          </>
        )}
      </nav>
    </header>
  )
}
