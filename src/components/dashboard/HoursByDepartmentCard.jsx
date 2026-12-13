import StatCard from './StatCard'
import { formatHours, hoursByDepartment } from '../../lib/dashboardStats'

export default function HoursByDepartmentCard({ useCases }) {
  const rows = hoursByDepartment(useCases)
  return (
    <StatCard title="Hours saved per week by department" subtitle="In use only">
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-slate-500">No data</p>
      ) : (
        <table className="mt-2 w-full text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.department} className="border-t border-slate-100">
                <td className="py-1">{row.department}</td>
                <td className="py-1 text-right font-semibold">{formatHours(row.hours)} h</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </StatCard>
  )
}
