import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { STATUSES } from '../lib/constants'
import StatusBadge from '../components/StatusBadge'

function ReviewItem({ useCase, onUpdated }) {
  const [status, setStatus] = useState(useCase.status)
  const [comment, setComment] = useState(useCase.manager_comment ?? '')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  async function handleSave() {
    setSaving(true)
    setMessage({ type: '', text: '' })
    // Only status and manager_comment are ever sent from here.
    const { data, error } = await supabase
      .from('use_cases')
      .update({ status, manager_comment: comment.trim() || null })
      .eq('id', useCase.id)
      .select('status, manager_comment')
    setSaving(false)

    if (error) {
      setMessage({ type: 'error', text: error.message })
    } else if (!data || data.length === 0) {
      setMessage({ type: 'error', text: 'Nothing was saved. You may not be allowed to change this.' })
    } else {
      setMessage({ type: 'ok', text: 'Saved.' })
      onUpdated(useCase.id, data[0])
    }
  }

  return (
    <li className="rounded border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold">{useCase.title}</h2>
          <p className="text-sm text-slate-500">
            {useCase.profiles?.full_name || 'Unknown author'} ·{' '}
            {new Date(useCase.created_at).toLocaleDateString()}
          </p>
        </div>
        <StatusBadge status={useCase.status} />
      </div>

      <p className="mt-2 whitespace-pre-line text-sm">{useCase.problem}</p>
      <p className="mt-2 text-sm text-slate-600">
        {useCase.ai_tool} · {useCase.departments?.name ?? 'No department'} ·{' '}
        {useCase.hours_saved_per_week} h/week
      </p>

      <div className="mt-3 grid gap-3 sm:grid-cols-[10rem_1fr_auto] sm:items-end">
        <label className="block text-sm">
          <span className="text-slate-700">Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-2 py-2"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-slate-700">Manager comment</span>
          <input
            type="text"
            value={comment}
            maxLength={500}
            onChange={(e) => setComment(e.target.value)}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
          />
        </label>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded bg-blue-600 px-3 py-2 text-white hover:bg-blue-500 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
      {message.text && (
        <p className={`mt-2 text-sm ${message.type === 'error' ? 'text-red-600' : 'text-green-700'}`}>
          {message.text}
        </p>
      )}
    </li>
  )
}

export default function Review() {
  const [useCases, setUseCases] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')

  useEffect(() => {
    Promise.all([
      supabase
        .from('use_cases')
        .select('*, profiles(full_name), departments(name)')
        .order('created_at', { ascending: false }),
      supabase.from('departments').select('id, name').order('name'),
    ]).then(([ucResult, deptResult]) => {
      const firstError = ucResult.error || deptResult.error
      if (firstError) setError(firstError.message)
      else {
        setUseCases(ucResult.data)
        setDepartments(deptResult.data)
      }
      setLoading(false)
    })
  }, [])

  function handleUpdated(id, changes) {
    setUseCases((list) => list.map((uc) => (uc.id === id ? { ...uc, ...changes } : uc)))
  }

  const visible = useCases.filter(
    (uc) =>
      (!statusFilter || uc.status === statusFilter) &&
      (!departmentFilter || uc.department_id === departmentFilter),
  )

  return (
    <div className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Review</h1>

      <div className="mb-4 flex flex-wrap gap-4">
        <label className="text-sm">
          <span className="mr-2 text-slate-700">Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded border border-slate-300 px-2 py-1"
          >
            <option value="">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="mr-2 text-slate-700">Department</span>
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="rounded border border-slate-300 px-2 py-1"
          >
            <option value="">All</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && <p className="text-slate-600">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && visible.length === 0 && (
        <p className="text-slate-600">
          {useCases.length === 0 ? 'No use cases yet' : 'No use cases match these filters'}
        </p>
      )}

      <ul className="space-y-3">
        {visible.map((uc) => (
          <ReviewItem key={uc.id} useCase={uc} onUpdated={handleUpdated} />
        ))}
      </ul>
    </div>
  )
}
