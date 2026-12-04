import { motion } from 'framer-motion'
import { ExternalLink, FlaskConical, Github, ArrowRight } from 'lucide-react'
import { useProjects } from '../hooks'
import { SectionHeader, StatusBadge, TechTag } from './NotebookUI'

const LabSection = () => {
  const { labProjects } = useProjects()

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          label="LAB / EXPERIMENTS"
          title={<span id="lab-heading">Lab &amp; Experiments</span>}
          subtitle="I experiment a lot. Some experiments become products — others exist to test an architecture, protocol, or workflow."
          annotation="Work-in-progress"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labProjects.map((item, index) => {
            const noteNumber = String(index + 1).padStart(2, '0')
            const techStack = Array.isArray(item.tech_stack) ? item.tech_stack : []
            const pipelineSteps = item.architecture
              ? item.architecture.split('→').map((s) => s.trim()).filter(Boolean)
              : null

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.25) }}
                className="bg-paper-card border-2 border-dashed border-ink rounded-xl p-5 sm:p-6 shadow-notebook-sm flex flex-col notebook-lined"
              >
                {/* Lab Note Header */}
                <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-ink/20">
                  <span className="mono-label text-xs font-bold text-ink flex items-center gap-1.5">
                    <FlaskConical className="w-3.5 h-3.5 text-notebook-red" aria-hidden="true" />
                    LAB NOTE #{noteNumber}
                  </span>
                  <StatusBadge status={item.status || 'Experiment'} />
                </div>

                <h3 className="heading-font text-xl font-bold text-ink mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Optional Architecture Pipeline (e.g. Perspica) */}
                {pipelineSteps && pipelineSteps.length > 1 && (
                  <div className="mb-4 p-3 bg-paper-soft border border-ink/25 rounded">
                    <span className="mono-label text-[10px] font-bold text-ink-faint uppercase block mb-2">
                      PIPELINE CONCEPT
                    </span>
                    <div className="flex flex-wrap items-center gap-1">
                      {pipelineSteps.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-1">
                          <span className="mono-label text-[11px] font-semibold px-1.5 py-0.5 bg-paper-card border border-ink/30 rounded-sm text-ink">
                            {step}
                          </span>
                          {i < pipelineSteps.length - 1 && (
                            <ArrowRight className="w-3 h-3 text-amber-800" aria-hidden="true" />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Question & Build notes */}
                {(item.problem || item.approach) && (
                  <dl className="space-y-2.5 mb-4 text-xs sm:text-sm">
                    {item.problem && (
                      <div>
                        <dt className="mono-label text-[10px] font-bold text-notebook-red uppercase">
                          QUESTION
                        </dt>
                        <dd className="text-ink-muted mt-0.5 leading-snug">{item.problem}</dd>
                      </div>
                    )}
                    {item.approach && (
                      <div>
                        <dt className="mono-label text-[10px] font-bold text-amber-900 uppercase">
                          BUILD / DIRECTION
                        </dt>
                        <dd className="text-ink-muted mt-0.5 leading-snug">{item.approach}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {/* Stack */}
                {techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {techStack.map((tech, idx) => (
                      <TechTag key={idx} muted>
                        {tech}
                      </TechTag>
                    ))}
                  </div>
                )}

                {/* Links */}
                {(item.github_url || item.link) && (
                  <div className="mt-auto pt-3 border-t border-ink/15 flex flex-wrap gap-2">
                    {item.github_url && (
                      <a
                        href={item.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono-label text-xs font-semibold bg-paper-tint hover:bg-amber-200 text-ink border border-ink px-3 py-1.5 rounded inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>SOURCE</span>
                      </a>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono-label text-xs font-semibold bg-ink hover:bg-amber-900 text-paper px-3 py-1.5 rounded inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>PREVIEW</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default LabSection
