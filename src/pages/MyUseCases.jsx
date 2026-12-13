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
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My use cases</h1>
        {!editing && (
          <button
            type="button"
            onClick={() => setEditing('new')}
            className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-500"
          >
            New use case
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

      {error && <p className="mb-4 text-red-600">Error: {error}</p>}
      {loading && <p className="text-slate-600">Loading...</p>}
      {!loading && !error && useCases.length === 0 && (
        <p className="text-slate-600">No use cases yet</p>
      )}

      <ul className="space-y-3">
        {useCases.map((uc) => (
          <li key={uc.id} className="rounded border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-semibold">{uc.title}</h2>
              <StatusBadge status={uc.status} />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {uc.ai_tool} · {uc.departments?.name ?? 'No department'} · {uc.hours_saved_per_week} h/week
            </p>
            {uc.manager_comment && (
              <p className="mt-2 rounded bg-slate-50 p-2 text-sm">
                <span className="font-medium">Manager comment:</span> {uc.manager_comment}
              </p>
            )}
            <div className="mt-3 flex items-center gap-3 text-sm">
              {uc.status === STATUSES[0] ? (
                <button type="button" onClick={() => setEditing(uc)} className="text-blue-600 underline">
                  Edit
                </button>
              ) : (
                <span className="text-slate-500">Locked after review</span>
              )}
              <button type="button" onClick={() => handleDelete(uc)} className="text-red-600 underline">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
