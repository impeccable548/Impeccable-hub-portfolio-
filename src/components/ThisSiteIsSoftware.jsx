import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'

const STACK_LAYERS = [
  { layer: 'UI', tech: 'React + Vite + Tailwind CSS' },
  { layer: 'CONTENT', tech: 'Supabase (PostgreSQL + Storage + Realtime)' },
  { layer: 'AUTH', tech: 'Supabase Auth' },
  { layer: 'MOTION', tech: 'Framer Motion' },
  { layer: 'DEPLOYMENT', tech: 'Vercel' },
]

const ThisSiteIsSoftware = () => {
  return (
    <section
      aria-label="This website is software"
      className="pb-14 sm:pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="bg-paper-soft border-2 border-ink rounded-xl p-5 sm:p-6 shadow-notebook-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-ink/15">
            <span className="mono-label text-xs font-bold text-ink flex items-center gap-2 uppercase">
              <Layers className="w-4 h-4 text-amber-800" aria-hidden="true" />
              THIS WEBSITE IS SOFTWARE
            </span>
            <span className="mono-label text-[11px] text-ink-faint">
              Built and maintained by Impeccable.
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {STACK_LAYERS.map((item) => (
              <div
                key={item.layer}
                className="bg-paper-card border border-ink/30 rounded p-3"
              >
                <span className="mono-label text-[10px] font-bold text-amber-900 uppercase block">
                  {item.layer}
                </span>
                <span className="text-xs sm:text-sm font-medium text-ink mt-1 block">
                  {item.tech}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ThisSiteIsSoftware
