import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'
import { STATUSES } from '../lib/constants'
import UseCaseForm from './UseCaseForm'

export default function MyUseCases() {
  const { session } = useAuth()
  const userId = session.user.id

  const [useCases, setUseCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  // null = form closed, 'new' = create, otherwise the row being edited
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('use_cases')
      .select('*, departments(name)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else {
      setError('')
      setUseCases(data)
    }
    setLoading(false)
  }, [userId])

  useEffect(() => {
    load()
  }, [load])

  async function handleDelete(useCase) {
    if (!window.confirm(`Delete "${useCase.title}"?`)) return
    const { error } = await supabase.from('use_cases').delete().eq('id', useCase.id)
    if (error) setError(error.message)
    else load()
  }

  function handleSaved() {
    setEditing(null)
    load()
  }

  return (
    <div className="page max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h1 className="page-title">My use cases</h1>
          <p className="text-slate-500">Every way AI helps you get work done.</p>
        </div>
        {!editing && (
          <button type="button" onClick={() => setEditing('new')} className="btn-primary">
            + New use case
          </button>
        )}
      </div>

      {editing && (
        <UseCaseForm
          key={editing === 'new' ? 'new' : editing.id}
          useCase={editing === 'new' ? null : editing}
          onSaved={handleSaved}
          onCancel={() => setEditing(null)}
        />
      )}

      {error && <p className="error-box mb-4">Error: {error}</p>}
      {loading && <p className="text-slate-500">Loading...</p>}
      {!loading && !error && useCases.length === 0 && (
        <div className="card py-12 text-center">
          <p className="text-4xl">🌱</p>
          <p className="mt-2 text-lg font-bold">No use cases yet</p>
          <p className="text-slate-500">Add your first one with the button above.</p>
        </div>
      )}

      <ul className="space-y-4">
        {useCases.map((uc) => (
          <li key={uc.id} className="card card-hover">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-bold">{uc.title}</h2>
              <StatusBadge status={uc.status} />
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="chip">🤖 {uc.ai_tool}</span>
              <span className="chip">🏢 {uc.departments?.name ?? 'No department'}</span>
              <span className="chip bg-violet-100 text-violet-700">⏱ {uc.hours_saved_per_week} h/week</span>
            </div>
            {uc.manager_comment && (
              <p className="mt-3 rounded-xl border-l-4 border-violet-400 bg-violet-50 px-3 py-2 text-sm text-slate-700">
                <span className="font-semibold text-violet-700">Manager comment:</span> {uc.manager_comment}
              </p>
            )}
            <div className="mt-4 flex items-center gap-4">
              {uc.status === STATUSES[0] ? (
                <button type="button" onClick={() => setEditing(uc)} className="btn-link">
                  Edit
                </button>
              ) : (
                <span className="text-sm text-slate-400">🔒 Locked after review</span>
              )}
              <button type="button" onClick={() => handleDelete(uc)} className="btn-link-danger">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
