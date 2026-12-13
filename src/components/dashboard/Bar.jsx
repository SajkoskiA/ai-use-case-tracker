// Small horizontal bar: `value` out of `max`.
export default function Bar({ value, max, className = 'from-indigo-500 to-violet-500' }) {
  const width = max > 0 ? Math.max((value / max) * 100, value > 0 ? 4 : 0) : 0
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full rounded-full bg-gradient-to-r ${className}`} style={{ width: `${width}%` }} />
    </div>
  )
}
