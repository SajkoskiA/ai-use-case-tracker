import { STATUSES } from '../lib/constants'

// Same order as STATUSES: Idea, Testing, In use, Rejected
const STYLES = [
  { pill: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500' },
  { pill: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500' },
  { pill: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500' },
  { pill: 'bg-rose-100 text-rose-800', dot: 'bg-rose-500' },
]

export default function StatusBadge({ status }) {
  const style = STYLES[STATUSES.indexOf(status)] ?? STYLES[0]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  )
}
