import React, { useLayoutEffect, useRef } from 'react'

const targets = '.section-heading, .section-description, .card-hover, .split-panel, .hero-copy > *, .stack-diagram, .footer-content'

export default function FadeIn({ children, className = '' }) {
  const container = useRef(null)

  useLayoutEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const elements = container.current.querySelectorAll(targets)
    const observer = new IntersectionObserver(entries => {
      let order = 0
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        // Stagger only elements entering together, capped for large grids.
        target.style.setProperty('--reveal-delay', Math.min(order++, 4) * 65 + 'ms')
        target.classList.replace('reveal-pending', 'reveal-in')
        observer.unobserve(target)
      }
    })

    elements.forEach(element => {
      element.classList.add('reveal-pending')
      observer.observe(element)
    })
    return () => {
      observer.disconnect()
      elements.forEach(element => {
        element.classList.remove('reveal-pending', 'reveal-in')
        element.style.removeProperty('--reveal-delay')
      })
    }
  }, [])

  return <div ref={container} className={`fade-in-section ${className}`}>{children}</div>
}
