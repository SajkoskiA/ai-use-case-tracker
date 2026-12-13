import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { DEMO_MANAGER } from '../lib/constants'
import AuthShell from '../components/AuthShell'

export default function Login() {
  const { session, loading, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && session) return <Navigate to="/my-use-cases" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const { error } = await signIn(email.trim(), password)
    if (error) setError(error.message)
    setSubmitting(false)
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to track how AI saves you time.">
      <div className="mb-5 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-900">
        <p className="font-bold">🔑 Demo manager account</p>
        <p className="mt-1">
          Email: <code className="rounded bg-white/80 px-1.5 py-0.5">{DEMO_MANAGER.email}</code>
        </p>
        <p className="mt-1">
          Password: <code className="rounded bg-white/80 px-1.5 py-0.5">{DEMO_MANAGER.password}</code>
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail(DEMO_MANAGER.email)
            setPassword(DEMO_MANAGER.password)
          }}
          className="btn-link mt-2"
        >
          Fill the form for me
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="label">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        </label>
        <label className="label">
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </label>
        {error && <p className="error-box">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        No account yet?{' '}
        <Link to="/signup" className="btn-link">
          Sign up
        </Link>
      </p>
    </AuthShell>
  )
}
