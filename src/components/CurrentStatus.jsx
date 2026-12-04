import { motion } from 'framer-motion'

const STATUS_ITEMS = [
  {
    label: 'BUILDING',
    dotClass: 'bg-notebook-green',
    text: 'Practical full-stack web apps, APIs, and cleaner backend architectures',
  },
  {
    label: 'LEARNING',
    dotClass: 'bg-notebook-blue',
    text: 'Systems design, data modeling, and reliable deployment workflows',
  },
  {
    label: 'EXPERIMENTING',
    dotClass: 'bg-amber-600',
    text: 'AI-assisted engineering workflows, tool-using agents, and prototypes',
  },
]

const CurrentStatus = () => {
  return (
    <section aria-label="Current status" className="pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="bg-paper-card border-2 border-ink rounded-lg p-4 sm:p-5 shadow-notebook-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-ink/15">
            <span className="mono-label text-xs font-bold text-ink uppercase">
              CURRENT STATUS
            </span>
            <span className="mono-label text-[11px] text-ink-faint">
              BUILDING · LEARNING · EXPERIMENTING
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {STATUS_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-paper-soft/70 border border-ink/20 rounded p-3 flex flex-col gap-1"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${item.dotClass}`}
                    aria-hidden="true"
                  />
                  <span className="mono-label text-xs font-bold text-ink">
                    {item.label}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-ink-muted leading-snug">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CurrentStatus
