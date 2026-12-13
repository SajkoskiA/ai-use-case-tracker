import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/AuthShell'

export default function Signup() {
  const { session, loading, signUp } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && session) return <Navigate to="/my-use-cases" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    const { error } = await signUp(fullName.trim(), email.trim(), password)
    if (error) setError(error.message)
    setSubmitting(false)
  }

  return (
    <AuthShell title="Join the team" subtitle="Create an account and log your first AI win.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="label">
          Full name
          <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="input" />
        </label>
        <label className="label">
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        </label>
        <label className="label">
          Password (min 6 characters)
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </label>
        {error && <p className="error-box">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? 'Creating account...' : 'Sign up'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="btn-link">
          Log in
        </Link>
      </p>
    </AuthShell>
  )
}
