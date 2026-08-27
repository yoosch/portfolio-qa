import { useEffect, useRef } from 'react'

/**
 * Attaches IntersectionObserver to all .reveal elements inside the ref container
 * as a fallback for browsers that don't support scroll-driven animations.
 */
export function useRevealObserver(containerRef) {
  useEffect(() => {
    // If CSS scroll-driven animations are supported, CSS handles it
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return

    const elements = containerRef?.current
      ? containerRef.current.querySelectorAll('.reveal')
      : document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [containerRef])
}

/**
 * Scroll spy hook — returns the active section id based on scroll position.
 */
export function useScrollSpy(sectionIds, options = {}) {
  const activeRef = useRef(null)

  useEffect(() => {
    const { offset = 80 } = options

    const handler = () => {
      const scrollY = window.scrollY + offset
      let current = sectionIds[0]
      sectionIds.forEach(id => {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) current = id
      })
      if (activeRef.current !== current) {
        activeRef.current = current
        document.dispatchEvent(new CustomEvent('scrollspy', { detail: current }))
      }
    }

    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [sectionIds, options])
}
