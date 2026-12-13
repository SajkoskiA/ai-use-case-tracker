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
    <div className="page">
      <h1 className="page-title">Dashboard</h1>
      <p className="mb-6 text-slate-500">How much time AI saves the company every week.</p>

      {loading && <p className="text-slate-500">Loading...</p>}
      {error && <p className="error-box">Error: {error}</p>}
      {!loading && !error && useCases.length === 0 && (
        <p className="card text-slate-600">No use cases yet, so there are no numbers to show.</p>
      )}

      {!loading && !error && useCases.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          <StatCard
            hero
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
