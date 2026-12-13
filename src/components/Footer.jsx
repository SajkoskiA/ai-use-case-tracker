import { GITHUB_URL } from '../lib/constants'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-500">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        className="hover:text-slate-900 underline"
      >
        GitHub repository
      </a>
    </footer>
  )
}
