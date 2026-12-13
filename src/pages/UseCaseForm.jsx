import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'
import { AI_TOOLS } from '../lib/constants'

// Create (useCase = null) or edit (useCase = row). Sends only the editable fields.
export default function UseCaseForm({ useCase, onSaved, onCancel }) {
  const { session } = useAuth()
  const [departments, setDepartments] = useState([])
  const [deptLoading, setDeptLoading] = useState(true)
  const [deptError, setDeptError] = useState('')

  const [title, setTitle] = useState(useCase?.title ?? '')
  const [problem, setProblem] = useState(useCase?.problem ?? '')
  const [aiTool, setAiTool] = useState(useCase?.ai_tool ?? AI_TOOLS[0])
  const [departmentId, setDepartmentId] = useState(useCase?.department_id ?? '')
  const [hours, setHours] = useState(String(useCase?.hours_saved_per_week ?? 0))

  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase
      .from('departments')
      .select('id, name')
      .order('name')
      .then(({ data, error }) => {
        if (error) setDeptError(error.message)
        else setDepartments(data)
        setDeptLoading(false)
      })
  }, [])

  function validate() {
    if (!title.trim()) return 'Title is required.'
    if (!problem.trim()) return 'Problem it solves is required.'
    if (!departmentId) return 'Please choose a department.'
    const h = Number(hours)
    if (hours === '' || Number.isNaN(h)) return 'Hours saved per week must be a number.'
    if (h < 0) return 'Hours saved per week cannot be negative.'
    return ''
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const message = validate()
    if (message) {
      setError(message)
      return
    }
    setError('')
    setSaving(true)

    // Never status, manager_comment or role.
    const fields = {
      title: title.trim(),
      problem: problem.trim(),
      ai_tool: aiTool,
      department_id: departmentId,
      hours_saved_per_week: Number(hours),
    }

    let result
    if (useCase) {
      result = await supabase.from('use_cases').update(fields).eq('id', useCase.id).select()
    } else {
      result = await supabase
        .from('use_cases')
        .insert({ user_id: session.user.id, ...fields })
        .select()
    }

    setSaving(false)
    if (result.error) {
      setError(result.error.message)
    } else if (!result.data || result.data.length === 0) {
      setError('Nothing was saved. You may not be allowed to edit this use case.')
    } else {
      onSaved()
    }
  }

  const inputClass = 'input'

  return (
    <form onSubmit={handleSubmit} className="card mb-6 space-y-4">
      <h2 className="text-xl font-extrabold">{useCase ? 'Edit use case' : 'New use case'}</h2>

      <label className="block">
        <span className="label">Title</span>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} />
      </label>

      <label className="block">
        <span className="label">Problem it solves</span>
        <textarea rows={4} value={problem} onChange={(e) => setProblem(e.target.value)} className={inputClass} />
      </label>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="label">AI tool</span>
          <select value={aiTool} onChange={(e) => setAiTool(e.target.value)} className={inputClass}>
            {AI_TOOLS.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label">Department</span>
          <select
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            disabled={deptLoading}
            className={inputClass}
          >
            <option value="">{deptLoading ? 'Loading...' : 'Choose...'}</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="label">Hours saved per week</span>
          <input
            type="number"
            min="0"
            step="0.5"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      {deptError && <p className="error-box">Could not load departments: {deptError}</p>}
      {error && <p className="error-box">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="btn-primary"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  )
}
