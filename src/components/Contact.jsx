import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, MessageCircle, CheckCircle, Loader, Github, Twitter } from 'lucide-react'
import { useContact } from '../hooks'
import { SectionHeader } from './NotebookUI'

const Contact = () => {
  const { submitMessage, submitting } = useContact()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [honeypot, setHoneypot] = useState('')
  const [formSuccess, setFormSuccess] = useState(false)

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '2348069711972'
  const envEmail = import.meta.env.VITE_EMAIL
  const email =
    envEmail && envEmail !== 'igheleraro2@gmail.com'
      ? envEmail
      : 'impeccable.devv@gmail.com'

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Simple bot honeypot guard
    if (honeypot.trim() !== '') {
      setFormSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      return
    }

    const { error } = await submitMessage(formData)

    if (!error) {
      setFormSuccess(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setFormSuccess(false), 5000)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="06"
          label="CONTACT"
          title={<span id="contact-heading">Got something worth building?</span>}
          subtitle="I'm interested in interesting problems, useful products, collaborations and ambitious experiments."
          annotation="Direct & Supabase-backed"
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 notebook-card rounded-xl p-6 sm:p-8"
          >
            <h3 className="heading-font text-xl sm:text-2xl font-bold text-ink mb-5">
              Send a message
            </h3>

            {formSuccess && (
              <div
                role="status"
                className="mb-6 p-4 bg-emerald-50 border-2 border-notebook-green rounded-lg flex items-center gap-3 text-notebook-green"
              >
                <CheckCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
                <p className="font-semibold text-sm sm:text-base">
                  Message sent. I&apos;ll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block mono-label text-xs font-bold text-ink uppercase mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ada Lovelace"
                  className="w-full px-4 py-2.5 bg-paper border-2 border-ink/40 focus:border-ink rounded-lg text-ink text-sm sm:text-base transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block mono-label text-xs font-bold text-ink uppercase mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-2.5 bg-paper border-2 border-ink/40 focus:border-ink rounded-lg text-ink text-sm sm:text-base transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block mono-label text-xs font-bold text-ink uppercase mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what you're building or exploring..."
                  className="w-full px-4 py-2.5 bg-paper border-2 border-ink/40 focus:border-ink rounded-lg text-ink text-sm sm:text-base resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-ink hover:bg-amber-900 disabled:bg-ink/50 text-paper py-3.5 px-6 rounded-lg font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 border-2 border-ink shadow-notebook-sm transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Let&apos;s build something real.</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Direct Channels */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.08 }}
            aria-label="Direct contact channels"
            className="lg:col-span-5 space-y-4"
          >
            <div className="bg-paper-card border-2 border-ink rounded-xl p-6 shadow-notebook-sm space-y-3">
              <span className="mono-label text-xs font-bold text-amber-900 uppercase block">
                DIRECT CHANNELS
              </span>

              <a
                href={`mailto:${email}`}
                className="flex items-center justify-between p-3.5 rounded-lg bg-paper-soft hover:bg-paper-tint border border-ink/30 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-amber-900 flex-shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="mono-label text-xs font-bold text-ink">EMAIL</p>
                    <p className="text-xs sm:text-sm text-ink-muted truncate">{email}</p>
                  </div>
                </div>
                <span className="mono-label text-xs text-ink-faint" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg bg-paper-soft hover:bg-paper-tint border border-ink/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-notebook-green flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="mono-label text-xs font-bold text-ink">WHATSAPP</p>
                    <p className="text-xs sm:text-sm text-ink-muted">Direct chat</p>
                  </div>
                </div>
                <span className="mono-label text-xs text-ink-faint" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                href="https://github.com/impeccable548"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg bg-paper-soft hover:bg-paper-tint border border-ink/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-ink flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="mono-label text-xs font-bold text-ink">GITHUB</p>
                    <p className="text-xs sm:text-sm text-ink-muted">@impeccable548</p>
                  </div>
                </div>
                <span className="mono-label text-xs text-ink-faint" aria-hidden="true">
                  →
                </span>
              </a>

              <a
                href="https://x.com/impeccable_477"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-lg bg-paper-soft hover:bg-paper-tint border border-ink/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Twitter className="w-5 h-5 text-ink flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="mono-label text-xs font-bold text-ink">X (TWITTER)</p>
                    <p className="text-xs sm:text-sm text-ink-muted">@impeccable_477</p>
                  </div>
                </div>
                <span className="mono-label text-xs text-ink-faint" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default Contact