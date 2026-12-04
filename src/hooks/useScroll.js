import { useState, useEffect, useCallback } from 'react'

const NAVBAR_OFFSET = 76

export const useScroll = () => {
  const [scrollY, setScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState('up')
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY) {
        setScrollDirection('down')
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up')
      }

      setScrollY(currentScrollY)
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [lastScrollY])

  const isInViewport = useCallback((elementId) => {
    const element = document.getElementById(elementId)
    if (!element) return false

    const rect = element.getBoundingClientRect()
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    )
  }, [])

  // Smooth scroll with fixed-navbar offset
  const scrollToElement = useCallback((elementId) => {
    const element = document.getElementById(elementId)
    if (!element) return

    const top = Math.max(
      0,
      element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET
    )

    window.scrollTo({
      top,
      behavior: 'smooth',
    })

    try {
      window.history.replaceState(null, '', `#${elementId}`)
    } catch {
      // ignore history errors in sandboxed iframes
    }
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })

    try {
      window.history.replaceState(null, '', window.location.pathname)
    } catch {
      // ignore
    }
  }, [])

  return {
    scrollY,
    scrollDirection,
    isInViewport,
    scrollToElement,
    scrollToTop,
  }
}

export default useScroll