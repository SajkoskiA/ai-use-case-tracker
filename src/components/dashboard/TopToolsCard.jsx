import StatCard from './StatCard'
import Bar from './Bar'
import { formatHours, topTools } from '../../lib/dashboardStats'

export default function TopToolsCard({ useCases }) {
  const rows = topTools(useCases)
  const max = Math.max(0, ...rows.map((r) => r.count))
  return (
    <StatCard title="Most used AI tools" subtitle="Use cases per tool (all statuses), hours are In use only">
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">No data</p>
      ) : (
        <ul className="mt-3 space-y-3">
          {rows.map((row, i) => (
            <li key={row.tool}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="font-medium">
                  {i === 0 && '🏆 '}
                  {row.tool}
                </span>
                <span>
                  <span className="font-extrabold">{row.count}</span>
                  <span className="ml-2 text-slate-500">{formatHours(row.hours)} h/week</span>
                </span>
              </div>
              <Bar value={row.count} max={max} className="from-pink-500 to-violet-500" />
            </li>
          ))}
        </ul>
      )}
    </StatCard>
  )
}
