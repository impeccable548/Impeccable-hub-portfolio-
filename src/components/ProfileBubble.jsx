import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Github } from 'lucide-react'
import { storage } from '../lib/supabase'

const GITHUB_AVATAR_URL = 'https://avatars.githubusercontent.com/u/218583982?v=4'
const DISMISS_KEY = 'impeccable_profile_bubble_dismissed'

const ProfileBubble = () => {
  const [visible, setVisible] = useState(false)
  const [avatarSrc, setAvatarSrc] = useState(GITHUB_AVATAR_URL)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === '1') return
    } catch {
      // ignore storage errors
    }

    const showTimer = setTimeout(() => setVisible(true), 500)
    const autoHideTimer = setTimeout(() => setVisible(false), 14000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(autoHideTimer)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // ignore storage errors
    }
  }

  const handleAvatarError = () => {
    const supabaseFallback = storage.getPublicUrl('uploads', 'profile/providence-dp.jpg')
    if (avatarSrc !== supabaseFallback) {
      setAvatarSrc(supabaseFallback)
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Builder note from Providence"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-80 z-30 pointer-events-auto"
        >
          <div className="bg-paper-card border-2 border-ink shadow-notebook rounded-lg p-3.5 relative">
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss greeting note"
              className="absolute top-2 right-2 p-1 rounded hover:bg-paper-tint text-ink-faint hover:text-ink transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-start gap-3 pr-5">
              <div className="relative flex-shrink-0">
                <img
                  src={avatarSrc}
                  alt="Providence (impeccable548) GitHub avatar"
                  onError={handleAvatarError}
                  className="w-12 h-12 rounded-full border-2 border-ink object-cover bg-paper-tint"
                />
                <span
                  title="Active"
                  className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-notebook-green border-2 border-paper-card"
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="comic-font text-sm text-amber-900 tracking-wider leading-none">
                    IMPECCABLE
                  </span>
                  <span className="mono-label text-[10px] px-1.5 py-0.5 bg-paper-tint border border-ink/30 rounded-sm text-ink-muted">
                    NOTE
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-ink leading-snug">
                  Hey — I&apos;m <strong className="font-semibold">Providence</strong>. Welcome to my engineering notebook.
                </p>

                <a
                  href="https://github.com/impeccable548"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 mono-label text-[11px] text-amber-800 hover:text-ink underline underline-offset-2"
                >
                  <Github className="w-3 h-3" aria-hidden="true" />
                  <span>@impeccable548</span>
                </a>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

export default ProfileBubble
