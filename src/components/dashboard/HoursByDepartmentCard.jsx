import StatCard from './StatCard'
import Bar from './Bar'
import { formatHours, hoursByDepartment } from '../../lib/dashboardStats'

export default function HoursByDepartmentCard({ useCases }) {
  const rows = hoursByDepartment(useCases)
  const max = Math.max(0, ...rows.map((r) => r.hours))
  return (
    <StatCard title="Hours saved per week by department" subtitle="In use only">
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">No data</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {rows.map((row) => (
            <li key={row.department}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">{row.department}</span>
                <span className="font-extrabold">{formatHours(row.hours)} h</span>
              </div>
              <Bar value={row.hours} max={max} className="from-emerald-400 to-sky-500" />
            </li>
          ))}
        </ul>
      )}
    </StatCard>
  )
}
