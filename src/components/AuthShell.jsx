// Shared layout for Login and Signup: centered card with a gradient headline.
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-10" style={{ animation: 'rise 0.4s ease-out both' }}>
      <div className="mb-6 text-center">
        <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-pink-500 text-2xl text-white shadow-lg shadow-violet-500/30">
          ✦
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight">
          <span className="gradient-text">{title}</span>
        </h1>
        <p className="mt-1 text-slate-500">{subtitle}</p>
      </div>
      <div className="card p-6">{children}</div>
    </div>
  )
}
