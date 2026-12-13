// Wrapper for every dashboard card. Give it a big number, or children for tables/lists.
// `hero` makes it a colourful highlight card.
export default function StatCard({ title, value, subtitle, hero = false, children }) {
  const base = hero
    ? 'rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 p-6 text-white shadow-xl shadow-violet-600/30'
    : 'card card-hover'
  return (
    <section className={base}>
      <h2 className={`text-sm font-semibold ${hero ? 'text-white/80' : 'text-slate-500'}`}>{title}</h2>
      {value !== undefined && <p className="mt-1 text-5xl font-extrabold tracking-tight">{value}</p>}
      {subtitle && <p className={`mt-1 text-sm ${hero ? 'text-white/80' : 'text-slate-500'}`}>{subtitle}</p>}
      {children}
    </section>
  )
}
