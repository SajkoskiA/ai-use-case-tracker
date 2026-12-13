import { STATUSES } from '../lib/constants'

// Same order as STATUSES: Idea, Testing, In use, Rejected
const STYLES = [
  'bg-slate-100 text-slate-700',
  'bg-amber-100 text-amber-800',
  'bg-green-100 text-green-800',
  'bg-red-100 text-red-800',
]

export default function StatusBadge({ status }) {
  const style = STYLES[STATUSES.indexOf(status)] ?? STYLES[0]
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${style}`}>
      {status}
    </span>
  )
}
