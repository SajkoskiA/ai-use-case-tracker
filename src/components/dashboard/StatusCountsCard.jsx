import StatCard from './StatCard'
import StatusBadge from '../StatusBadge'
import { countByStatus } from '../../lib/dashboardStats'

export default function StatusCountsCard({ useCases }) {
  const rows = countByStatus(useCases)
  return (
    <StatCard title="Use cases per status">
      <ul className="mt-2 space-y-1">
        {rows.map((row) => (
          <li key={row.status} className="flex items-center justify-between">
            <StatusBadge status={row.status} />
            <span className="font-semibold">{row.count}</span>
          </li>
        ))}
      </ul>
    </StatCard>
  )
}
