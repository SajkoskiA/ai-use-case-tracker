// Wrapper for every dashboard card. Give it a big number, or children for tables/lists.
export default function StatCard({ title, value, subtitle, children }) {
  return (
    <section className="rounded border border-slate-200 bg-white p-4">
      <h2 className="text-sm font-medium text-slate-600">{title}</h2>
      {value !== undefined && <p className="mt-1 text-4xl font-bold">{value}</p>}
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      {children}
    </section>
  )
}
