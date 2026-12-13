import { GITHUB_URL } from '../lib/constants'

export default function Footer() {
  return (
    <footer className="py-6 text-center text-sm text-slate-500">
      Built with Claude Code ·{' '}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-violet-600 underline-offset-4 hover:underline"
      >
        GitHub repository
      </a>
    </footer>
  )
}
