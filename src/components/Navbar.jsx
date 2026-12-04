import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Lock, Menu, X, ShieldCheck } from 'lucide-react'
import { useScroll, useAdmin } from '../hooks'

const NAV_LINKS = [
  { label: 'WORK', href: '#work', id: 'work' },
  { label: 'PROCESS', href: '#process', id: 'process' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
]

const Navbar = ({ onAdminClick }) => {
  const { scrollY, scrollToTop, scrollToElement } = useScroll()
  const { isAdmin } = useAdmin()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isScrolled = scrollY > 24

  const handleLogoClick = () => {
    setMobileMenuOpen(false)
    scrollToTop()
  }

  const handleDesktopLinkClick = (e, id) => {
    e.preventDefault()
    scrollToElement(id)
  }

  const handleMobileLinkClick = (e, id) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    // Wait briefly for the mobile drawer collapse animation before computing scroll offset
    setTimeout(() => {
      scrollToElement(id)
    }, 180)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b-2 border-ink ${
        isScrolled
          ? 'bg-paper/95 backdrop-blur-sm shadow-notebook-sm'
          : 'bg-paper/90 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        {/* Brand / Home */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="comic-font text-2xl sm:text-3xl text-ink group-hover:text-amber-800 transition-colors leading-none">
            IMPECCABLE
          </span>
          <span className="hidden sm:inline-block mono-label text-[11px] px-1.5 py-0.5 bg-paper-tint border border-ink/40 text-amber-900 rounded-sm">
            v2.0
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleDesktopLinkClick(e, item.id)}
              className="mono-label text-xs font-semibold px-3.5 py-2 rounded text-ink-muted hover:text-ink hover:bg-paper-tint/80 transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="w-px h-5 bg-ink/20 mx-2" aria-hidden="true" />

          <button
            type="button"
            onClick={onAdminClick}
            aria-label={isAdmin ? 'Open Admin Dashboard' : 'Admin Sign In'}
            className={`mono-label text-xs font-semibold px-3 py-2 rounded border-2 border-ink inline-flex items-center gap-1.5 transition-all ${
              isAdmin
                ? 'bg-emerald-100 text-notebook-green shadow-notebook-sm'
                : 'bg-paper-card text-ink hover:bg-paper-tint shadow-notebook-sm'
            }`}
          >
            {isAdmin ? (
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isAdmin ? 'ADMIN' : 'CMS'}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onAdminClick}
            aria-label={isAdmin ? 'Open Admin Dashboard' : 'Admin Sign In'}
            className="p-2 min-h-[40px] min-w-[40px] rounded border-2 border-ink bg-paper-card text-ink flex items-center justify-center"
          >
            {isAdmin ? (
              <ShieldCheck className="w-4 h-4 text-notebook-green" aria-hidden="true" />
            ) : (
              <Lock className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 min-h-[40px] min-w-[40px] rounded border-2 border-ink bg-paper-tint text-ink flex items-center justify-center"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="md:hidden bg-paper-soft border-t-2 border-ink overflow-hidden"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleMobileLinkClick(e, item.id)}
                  className="mono-label text-sm font-semibold px-3 py-3 rounded border border-transparent hover:border-ink/20 hover:bg-paper-card text-ink flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-ink-faint" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar