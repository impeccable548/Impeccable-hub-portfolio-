import { motion } from 'framer-motion'
import { SectionHeader } from './NotebookUI'

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="05"
          label="ABOUT"
          title={<span id="about-heading">About Providence</span>}
          annotation="Background & direction"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="notebook-card rounded-xl p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-ink-muted leading-relaxed">
            <p className="text-base sm:text-lg text-ink font-semibold leading-snug">
              I&apos;m Providence — a developer focused on building practical software and growing deeper into systems engineering.
            </p>

            <p>
              I started by building interfaces and small web experiments, then moved deeper into
              backend APIs, database modeling, authentication, and full-stack application structure
              so I could understand and own software end-to-end.
            </p>

            <p>
              Today I use AI heavily as an engineering tool—not to skip thinking, but to explore
              options faster, prototype architectures, test assumptions, and ship cleaner software.
              I&apos;m increasingly focused on AI-assisted engineering workflows, agent systems, and
              understanding how software holds up beyond the UI.
            </p>
          </div>

          <div className="lg:col-span-4 bg-paper-soft border-2 border-ink rounded-lg p-5 space-y-4">
            <div>
              <span className="mono-label text-[11px] font-bold text-amber-900 uppercase block mb-1">
                WORKING LOOP
              </span>
              <p className="mono-label text-xs text-ink leading-relaxed">
                problem → architecture → implementation → deployment → iteration
              </p>
            </div>

            <div className="pt-3 border-t border-ink/15">
              <span className="mono-label text-[11px] font-bold text-amber-900 uppercase block mb-1">
                FOCUS
              </span>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Full-stack applications, backend APIs, structured data, and practical AI tooling.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
