import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Loader, Code2 } from 'lucide-react'
import { useProjects } from '../hooks'
import { SectionHeader, StatusBadge, TechTag } from './NotebookUI'

const Projects = () => {
  const { featuredProjects, selectedProjects, loading } = useProjects()

  if (loading) {
    return (
      <section id="work" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto notebook-card rounded-xl p-10 text-center">
          <Loader className="w-8 h-8 text-amber-800 animate-spin mx-auto" aria-hidden="true" />
          <p className="mt-3 mono-label text-sm text-ink-muted">
            Loading projects from Supabase...
          </p>
        </div>
      </section>
    )
  }

  const hasFeatured = featuredProjects.length > 0
  const hasSelected = selectedProjects.length > 0

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="01"
          label="WORK"
          title={<span id="work-heading">Selected Work</span>}
          subtitle="Practical applications built to solve real problems and sharpen full-stack implementation across UI, APIs, and data."
          annotation="Supabase-backed"
        />

        {!hasFeatured && !hasSelected ? (
          <div className="notebook-card rounded-xl p-8 text-center">
            <p className="mono-label text-sm text-ink-muted">
              No projects published yet. Add entries from the CMS panel.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Featured tier (rendered with higher visual weight when present) */}
            {hasFeatured && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="mono-label text-xs font-bold uppercase text-amber-900 bg-paper-tint px-2.5 py-1 border border-ink/40 rounded-sm">
                    Featured Work
                  </span>
                </div>
                <div className="space-y-6">
                  {featuredProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      featured
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Selected Work tier */}
            {hasSelected && (
              <div>
                {hasFeatured && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="mono-label text-xs font-bold uppercase text-ink-muted bg-paper-soft px-2.5 py-1 border border-ink/30 rounded-sm">
                      Selected Builds
                    </span>
                  </div>
                )}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index + featuredProjects.length}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

const ProjectCard = ({ project, index, featured = false }) => {
  const [imageError, setImageError] = useState(false)
  const cardNumber = String(index + 1).padStart(2, '0')
  const techStack = Array.isArray(project.tech_stack) ? project.tech_stack : []

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.25) }}
      className={`notebook-card notebook-card-interactive rounded-xl overflow-hidden flex flex-col ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Thumbnail / Fallback */}
      <div
        className={`relative bg-paper-soft border-b-2 border-ink overflow-hidden ${
          featured ? 'lg:col-span-5 lg:border-b-0 lg:border-r-2 min-h-[220px]' : 'h-48'
        }`}
      >
        {project.image_url && !imageError ? (
          <img
            src={project.image_url}
            alt={`${project.title} preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center notebook-lined">
            <Code2 className="w-9 h-9 text-amber-800 mb-2" aria-hidden="true" />
            <span className="mono-label text-xs text-ink-faint">
              {project.title}
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 bg-paper-card/95 border border-ink px-2 py-0.5 rounded-sm">
          <span className="mono-label text-[11px] font-bold text-ink">
            {cardNumber} / PROJECT
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className={`p-5 sm:p-6 flex flex-col flex-1 ${featured ? 'lg:col-span-7' : ''}`}>
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <h3 className="heading-font text-xl sm:text-2xl font-bold text-ink">
            {project.title}
          </h3>
          <div className="flex items-center gap-2">
            {project.year && (
              <span className="mono-label text-[11px] text-ink-faint">{project.year}</span>
            )}
            <StatusBadge status={project.status} />
          </div>
        </div>

        <p className="text-sm text-ink-muted leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Engineering Notes (only rendered when available) */}
        {(project.problem || project.approach || project.architecture) && (
          <dl className="space-y-2.5 mb-4 pt-3 border-t border-ink/15 text-xs sm:text-sm">
            {project.problem && (
              <div>
                <dt className="mono-label text-[10px] font-bold text-amber-900 uppercase">
                  PROBLEM
                </dt>
                <dd className="text-ink-muted mt-0.5 leading-snug">{project.problem}</dd>
              </div>
            )}
            {project.approach && (
              <div>
                <dt className="mono-label text-[10px] font-bold text-amber-900 uppercase">
                  BUILD
                </dt>
                <dd className="text-ink-muted mt-0.5 leading-snug">{project.approach}</dd>
              </div>
            )}
            {project.architecture && (
              <div>
                <dt className="mono-label text-[10px] font-bold text-notebook-blue uppercase">
                  ARCHITECTURE
                </dt>
                <dd className="mono-label text-[11px] text-ink bg-paper-soft border border-ink/20 rounded px-2.5 py-1.5 mt-1 leading-relaxed">
                  {project.architecture}
                </dd>
              </div>
            )}
          </dl>
        )}

        {/* Stack */}
        {techStack.length > 0 && (
          <div className="mb-5">
            <span className="mono-label text-[10px] font-bold text-ink-faint uppercase block mb-1.5">
              STACK
            </span>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech, idx) => (
                <TechTag key={idx}>{tech}</TechTag>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        {(project.link || project.github_url) && (
          <div className="mt-auto pt-3 border-t border-ink/15 flex flex-wrap gap-2.5">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label text-xs font-semibold bg-ink hover:bg-amber-900 text-paper px-3.5 py-2 rounded inline-flex items-center gap-1.5 transition-colors"
              >
                <span>VIEW PROJECT</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label text-xs font-semibold bg-paper-tint hover:bg-amber-200 text-ink border border-ink px-3.5 py-2 rounded inline-flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>VIEW SOURCE</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default Projects