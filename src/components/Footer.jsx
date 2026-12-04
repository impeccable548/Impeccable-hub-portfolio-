import { ArrowUp, Github, Mail, Twitter } from 'lucide-react'
import { useScroll } from '../hooks'

const Footer = () => {
  const { scrollToTop } = useScroll()
  const envEmail = import.meta.env.VITE_EMAIL
  const email =
    envEmail && envEmail !== 'igheleraro2@gmail.com'
      ? envEmail
      : 'impeccable.devv@gmail.com'
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-ink text-paper border-t-4 border-amber-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-paper/15">
          <div>
            <p className="comic-font text-2xl sm:text-3xl text-paper tracking-wider">
              IMPECCABLE®
            </p>
            <p className="mt-2 text-sm text-paper/80 max-w-md">
              Built with curiosity, caffeine &amp; questionable amounts of debugging.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/impeccable548"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg border border-paper/25 hover:border-amber-400 hover:text-amber-300 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://x.com/impeccable_477"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="p-2.5 rounded-lg border border-paper/25 hover:border-amber-400 hover:text-amber-300 transition-colors"
            >
              <Twitter className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="p-2.5 rounded-lg border border-paper/25 hover:border-amber-400 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-lg bg-amber-700 hover:bg-amber-600 text-paper transition-colors"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mono-label text-xs text-paper/65">
          <p>© {currentYear} IMPECCABLE® · Providence</p>
          <p>React · Vite · Tailwind · Supabase</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer