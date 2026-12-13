import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { formatHours, totalHoursInUse } from '../lib/dashboardStats'
import StatCard from '../components/dashboard/StatCard'
import StatusCountsCard from '../components/dashboard/StatusCountsCard'
import HoursByDepartmentCard from '../components/dashboard/HoursByDepartmentCard'
import TopToolsCard from '../components/dashboard/TopToolsCard'

export default function Dashboard() {
  const [useCases, setUseCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase
      .from('use_cases')
      .select('*, departments(name)')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setUseCases(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>

      {loading && <p className="text-slate-600">Loading...</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {!loading && !error && useCases.length === 0 && (
        <p className="text-slate-600">No use cases yet, so there are no numbers to show.</p>
      )}

      {!loading && !error && useCases.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          <StatCard
            title="Total hours saved per week"
            value={`${formatHours(totalHoursInUse(useCases))} h`}
            subtitle="Use cases with status In use only"
          />
          <StatusCountsCard useCases={useCases} />
          <HoursByDepartmentCard useCases={useCases} />
          <TopToolsCard useCases={useCases} />
        </div>
      )}
    </div>
  )
}
