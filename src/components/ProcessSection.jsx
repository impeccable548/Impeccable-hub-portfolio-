import { motion } from 'framer-motion'
import { SectionHeader } from './NotebookUI'

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    detail: 'Clarify the actual problem, constraints, and edge cases before touching code.',
  },
  {
    step: '02',
    title: 'MODEL',
    detail: 'Shape the data, entities, state transitions, and failure modes on paper first.',
  },
  {
    step: '03',
    title: 'ARCHITECT',
    detail: 'Separate UI, API boundaries, storage, and auth so each layer stays maintainable.',
  },
  {
    step: '04',
    title: 'BUILD',
    detail: 'Implement cleanly in small, inspectable increments—using AI to move faster, never blindly.',
  },
  {
    step: '05',
    title: 'TEST',
    detail: 'Verify real inputs, empty states, permissions, and mobile behavior under real data.',
  },
  {
    step: '06',
    title: 'SHIP',
    detail: 'Deploy to production, verify environment config, and check live network behavior.',
  },
  {
    step: '07',
    title: 'ITERATE',
    detail: 'Measure what breaks or feels clumsy, simplify the system, and improve from feedback.',
  },
]

const ProcessSection = () => {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="02"
          label="PROCESS"
          title={<span id="process-heading">How I Build</span>}
          subtitle="Software becomes reliable when you treat implementation as a sequence of deliberate decisions rather than rushing straight to output."
          annotation="Workflow"
        />

        {/* Desktop horizontal-flow grid / Mobile vertical timeline */}
        <div className="relative pl-6 md:pl-0">
          {/* Mobile vertical timeline spine */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-2 top-2 bottom-2 w-0.5 bg-ink/30"
          />

          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                className="relative bg-paper-card border-2 border-ink rounded-lg p-4 sm:p-5 shadow-notebook-sm flex flex-col"
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className="md:hidden absolute -left-[22px] top-5 w-3 h-3 rounded-full bg-amber-500 border-2 border-ink"
                />

                <div className="flex items-center justify-between mb-2">
                  <span className="mono-label text-xs font-bold px-2 py-0.5 bg-paper-tint border border-ink/40 rounded-sm text-ink">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden md:inline mono-label text-xs text-ink-faint"
                    >
                      →
                    </span>
                  )}
                </div>

                <h3 className="heading-font text-lg font-bold text-ink mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {item.detail}
                </p>
              </motion.li>
            ))}

            {/* 8th slot: Core Engineering Principle Callout */}
            <motion.li
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: 0.22 }}
              className="bg-ink text-paper border-2 border-ink rounded-lg p-5 shadow-notebook-sm flex flex-col justify-between"
            >
              <span className="mono-label text-[11px] text-amber-300 uppercase">
                CORE PRINCIPLE
              </span>
              <p className="heading-font text-lg sm:text-xl font-bold leading-snug my-3">
                &ldquo;AI accelerates my workflow. It doesn&apos;t replace understanding.&rdquo;
              </p>
              <span className="mono-label text-[11px] text-paper/70">
                {'// Inspect, test, verify'}
              </span>
            </motion.li>
          </ol>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
