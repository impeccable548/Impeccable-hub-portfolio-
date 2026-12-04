import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Loader } from 'lucide-react'
import { useSkills } from '../hooks'
import { SectionHeader } from './NotebookUI'

const Skills = () => {
  const { toolboxCategories, loading } = useSkills()
  const [openCategories, setOpenCategories] = useState({
    application: true,
    backend: true,
    data: true,
    ai: false,
    infrastructure: false,
    exploring: true,
  })

  const toggleCategory = (key) => {
    setOpenCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  if (loading) {
    return (
      <section id="toolbox" className="py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto notebook-card rounded-xl p-8 text-center">
          <Loader className="w-8 h-8 text-amber-800 animate-spin mx-auto" aria-hidden="true" />
          <p className="mt-3 mono-label text-sm text-ink-muted">Loading toolbox...</p>
        </div>
      </section>
    )
  }

  return (
    <section
      id="toolbox"
      aria-labelledby="toolbox-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="04"
          label="TOOLBOX"
          title={<span id="toolbox-heading">Engineering Toolbox</span>}
          subtitle="Grouped by what each layer does—separating tools I use to ship from technologies I am actively exploring."
          annotation="No arbitrary ratings"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {toolboxCategories.map((category, idx) => {
            const isExploring = category.key === 'exploring'
            const isOpenOnMobile = Boolean(openCategories[category.key])

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2) }}
                className={`rounded-xl border-2 border-ink p-5 shadow-notebook-sm ${
                  isExploring
                    ? 'bg-paper-soft border-dashed'
                    : 'bg-paper-card'
                }`}
              >
                {/* Mobile collapsible header / Desktop static header */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category.key)}
                  aria-expanded={isOpenOnMobile}
                  className="md:hidden w-full flex items-center justify-between text-left"
                >
                  <div>
                    <span
                      className={`mono-label text-xs font-bold uppercase ${
                        isExploring ? 'text-notebook-red' : 'text-amber-900'
                      }`}
                    >
                      {category.label}
                    </span>
                    <p className="text-xs text-ink-faint mt-0.5">{category.subtitle}</p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-ink transition-transform ${
                      isOpenOnMobile ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div className="hidden md:block pb-3 mb-3 border-b border-ink/15">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`mono-label text-xs font-bold uppercase ${
                        isExploring ? 'text-notebook-red' : 'text-amber-900'
                      }`}
                    >
                      {category.label}
                    </h3>
                    <span
                      className={`mono-label text-[10px] px-1.5 py-0.5 rounded-sm border ${
                        isExploring
                          ? 'bg-red-50 text-notebook-red border-notebook-red/40'
                          : 'bg-paper-soft text-ink-faint border-ink/20'
                      }`}
                    >
                      {isExploring ? 'LEARNING / TESTING' : `${category.items.length} TOOLS`}
                    </span>
                  </div>
                  <p className="text-xs text-ink-faint mt-1">{category.subtitle}</p>
                </div>

                <ul
                  className={`flex flex-wrap gap-2 ${
                    isOpenOnMobile ? 'mt-4 pt-3 border-t border-ink/15' : 'hidden'
                  } md:flex md:mt-0 md:pt-0 md:border-t-0`}
                >
                  {category.items.map((tool) => (
                    <li
                      key={tool}
                      className={`mono-label text-xs px-2.5 py-1.5 rounded border ${
                        isExploring
                          ? 'bg-paper-card border-ink/30 text-ink-muted'
                          : 'bg-paper-tint/75 border-ink/40 text-ink font-medium'
                      }`}
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills