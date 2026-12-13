import StatCard from './StatCard'
import Bar from './Bar'
import StatusBadge from '../StatusBadge'
import { countByStatus } from '../../lib/dashboardStats'

export default function StatusCountsCard({ useCases }) {
  const rows = countByStatus(useCases)
  const max = Math.max(...rows.map((r) => r.count))
  return (
    <StatCard title="Use cases per status">
      <ul className="mt-3 space-y-3">
        {rows.map((row) => (
          <li key={row.status}>
            <div className="mb-1 flex items-center justify-between">
              <StatusBadge status={row.status} />
              <span className="text-lg font-extrabold">{row.count}</span>
            </div>
            <Bar value={row.count} max={max} />
          </li>
        ))}
      </ul>
    </StatCard>
  )
}
