import { motion } from 'framer-motion'
import { ArrowDownRight, Github, Terminal } from 'lucide-react'
import { useScroll } from '../hooks'
import { Stamp } from './NotebookUI'

const Hero = () => {
  const { scrollToElement } = useScroll()

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="notebook-card rounded-xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          {/* Subtle notebook red margin line on larger screens */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 left-12 w-px bg-notebook-red/25"
          />

          <div className="lg:pl-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left / Primary Positioning */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-8"
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <Stamp colorClass="text-amber-800 border-amber-800 bg-paper-tint">
                  SOFTWARE BUILDER
                </Stamp>
                <span className="mono-label text-xs text-ink-faint">
                  NOTEBOOK // PROVIDENCE (IMPECCABLE)
                </span>
              </div>

              <h1
                id="hero-heading"
                className="heading-font text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-ink leading-[1.08] tracking-tight"
              >
                I build software from messy problems to working products.
              </h1>

              <p className="mt-5 mono-label text-sm sm:text-base text-amber-900 font-medium">
                Full-stack development · AI · systems · experimentation
              </p>

              <p className="mt-4 text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
                Focused on turning ambiguous ideas into structured interfaces, reliable APIs, and
                practical tools—grounded in understanding how every layer works under the hood.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToElement('work')}
                  className="bg-ink hover:bg-amber-900 text-paper px-6 py-3 rounded-lg font-semibold text-sm sm:text-base inline-flex items-center gap-2 border-2 border-ink shadow-notebook-sm transition-colors"
                >
                  <span>Explore Work</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href="https://github.com/impeccable548"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-paper-tint hover:bg-amber-200 text-ink px-5 py-3 rounded-lg font-semibold text-sm sm:text-base inline-flex items-center gap-2 border-2 border-ink shadow-notebook-sm transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>

            {/* Right / Field Log Annotation Block */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              aria-label="Engineering notebook summary"
              className="lg:col-span-4 bg-paper-soft border-2 border-ink rounded-lg p-5 notebook-lined"
            >
              <div className="flex items-center justify-between border-b border-ink/20 pb-2.5 mb-3">
                <span className="mono-label text-xs font-bold text-ink flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-amber-800" aria-hidden="true" />
                  FIELD_LOG.md
                </span>
                <span className="mono-label text-[11px] text-ink-faint">REV 2.0</span>
              </div>

              <dl className="space-y-3 text-xs sm:text-sm">
                <div>
                  <dt className="mono-label text-[11px] text-ink-faint uppercase">Approach</dt>
                  <dd className="text-ink font-medium mt-0.5">
                    Problem → Model → Architecture → Build → Test → Iterate
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[11px] text-ink-faint uppercase">Core Stack</dt>
                  <dd className="text-ink font-medium mt-0.5">
                    React, Python (Flask/Django), Supabase, PostgreSQL
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-[11px] text-ink-faint uppercase">Base</dt>
                  <dd className="text-ink font-medium mt-0.5">
                    Benin City · Available remotely
                  </dd>
                </div>
              </dl>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero