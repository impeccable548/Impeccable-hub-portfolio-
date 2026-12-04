import { motion } from 'framer-motion'

export const SectionHeader = ({ index, label, title, subtitle, annotation }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.4 }}
    className="mb-10 sm:mb-12"
  >
    <div className="flex flex-wrap items-center gap-3 mb-3">
      <span className="mono-label text-xs font-semibold px-2.5 py-1 bg-paper-tint border-2 border-ink text-ink rounded">
        {index} / {label}
      </span>
      {annotation && (
        <span className="mono-label text-xs text-ink-faint">
          {'// '}
          {annotation}
        </span>
      )}
    </div>
    <h2 className="heading-font text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-ink leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
)

const STATUS_STYLES = {
  built: 'bg-emerald-50 text-notebook-green border-notebook-green',
  active: 'bg-amber-50 text-amber-800 border-amber-700',
  experiment: 'bg-red-50 text-notebook-red border-notebook-red',
  rebuild: 'bg-blue-50 text-notebook-blue border-notebook-blue',
}

export const StatusBadge = ({ status }) => {
  if (!status) return null
  const normalized = status.toLowerCase()
  let style = STATUS_STYLES.active
  if (normalized.includes('built') || normalized.includes('live') || normalized.includes('shipped')) {
    style = STATUS_STYLES.built
  } else if (normalized.includes('rebuild')) {
    style = STATUS_STYLES.rebuild
  } else if (normalized.includes('experiment') || normalized.includes('lab') || normalized.includes('proto')) {
    style = STATUS_STYLES.experiment
  }

  return (
    <span className={`notebook-stamp text-[11px] rounded-sm inline-flex items-center gap-1.5 ${style}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  )
}

export const TechTag = ({ children, muted = false }) => (
  <span
    className={`mono-label text-xs px-2.5 py-1 rounded border ${
      muted
        ? 'bg-paper-soft border-amber-900/20 text-ink-muted'
        : 'bg-paper-tint/70 border-ink/30 text-ink font-medium'
    }`}
  >
    {children}
  </span>
)

export const Stamp = ({ children, colorClass = 'text-amber-800 border-amber-800' }) => (
  <span className={`notebook-stamp text-[11px] inline-block -rotate-1 rounded-sm ${colorClass}`}>
    {children}
  </span>
)

export const HandDrawnDivider = () => (
  <div className="my-2 sm:my-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
    <div className="h-px bg-amber-900/20 relative">
      <div className="absolute left-0 -top-1 w-2 h-2 border-2 border-amber-900/40 bg-paper rotate-45" />
      <div className="absolute right-0 -top-1 w-2 h-2 border-2 border-amber-900/40 bg-paper rotate-45" />
    </div>
  </div>
)
