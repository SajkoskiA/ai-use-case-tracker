import StatCard from './StatCard'
import { formatHours, topTools } from '../../lib/dashboardStats'

export default function TopToolsCard({ useCases }) {
  const rows = topTools(useCases)
  return (
    <StatCard title="Most used AI tools" subtitle="Use cases per tool (all statuses), hours are In use only">
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">No data</p>
      ) : (
        <table className="mt-2 w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="font-normal">Tool</th>
              <th className="text-right font-normal">Use cases</th>
              <th className="text-right font-normal">Hours/week</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.tool} className="border-t border-slate-100">
                <td className="py-1">{row.tool}</td>
                <td className="py-1 text-right font-semibold">{row.count}</td>
                <td className="py-1 text-right">{formatHours(row.hours)} h</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </StatCard>
  )
}
