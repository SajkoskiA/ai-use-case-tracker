import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [sessionReady, setSessionReady] = useState(false)
  const [profile, setProfile] = useState(null)
  const [profileLoading, setProfileLoading] = useState(false)
  const [profileError, setProfileError] = useState('')

  // 1. Keep the session in sync with Supabase.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setSessionReady(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  // 2. Load the profile (name + role) whenever the logged-in user changes.
  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) {
      setProfile(null)
      setProfileError('')
      setProfileLoading(false)
      return
    }
    let cancelled = false
    setProfileLoading(true)
    setProfileError('')
    supabase
      .from('profiles')
      .select('id, full_name, role')
      .eq('id', userId)
      .single()
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) {
          setProfile(null)
          setProfileError(error.message)
        } else {
          setProfile(data)
        }
        setProfileLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  // The role is never sent from here: the database trigger sets it to employee.
  async function signUp(fullName, email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) return { error }
    if (!data.session) {
      return {
        error: {
          message:
            'Account created, but email confirmation is still ON in Supabase. Turn it off (Authentication > Sign In / Providers > Email).',
        },
      }
    }
    return { error: null }
  }

  async function signIn(email, password) {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut()
    return { error }
  }

  // Still loading until we know the session AND (if logged in) the profile for that user.
  // Without the profile check, a refresh on /review or /dashboard briefly looks like
  // "not a manager" and ManagerRoute redirects away.
  const loading =
    !sessionReady || profileLoading || (!!userId && profile?.id !== userId && !profileError)

  const value = {
    session,
    profile,
    profileError,
    loading,
    isManager: profile?.role === 'manager',
    signUp,
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
