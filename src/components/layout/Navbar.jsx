import React, { useState, useEffect } from 'react'
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navLinks.map(({ href }) => document.querySelector(href))
    const initialSection = sections.find(section => '#' + section.id === window.location.hash)
    if (initialSection && window.scrollY === 0) {
      initialSection.scrollIntoView({ behavior: 'instant' })
    }
    const updateActive = (event) => {
      const marker = window.innerHeight * 0.35
      const current = sections.findLast(section => section.getBoundingClientRect().top <= marker)
      const id = current?.id ?? 'home'
      setActiveSection(id)

      // Preserve incoming deep links on mount and avoid a history entry per section.
      if (event?.type === 'scroll' && window.location.hash !== '#' + id) {
        window.history.replaceState(window.history.state, '', '#' + id)
      }
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const dismiss = event => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !event.target.closest('.site-header'))) {
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header
      className="site-header"
    >
      <a className="site-brand" href="#home" onClick={closeMenu}>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M10 11v18m12-18L10 21m6-5 9 13 7-18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Kartikey Verma</span>
      </a>
      <nav className="nav-pill hidden xl:flex items-center" aria-label="Main navigation">
        <div className="desktop-nav" style={{ '--active-index': navLinks.findIndex(link => link.href === '#' + activeSection), '--link-count': navLinks.length }}>
          {navLinks.map((link) => {
            const id = link.href.substring(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {link.name}
              </a>
            )
          })}
        </div>
      </nav>

      <a className="btn-secondary header-resume" href="/Kartikey_Verma_Resume.pdf" target="_blank" rel="noreferrer">Resume <FiArrowUpRight /></a>
      <div className="mobile-nav-bar xl:hidden">
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav-panel xl:hidden"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => {
            const id = link.href.substring(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="mobile-nav-index">{String(navLinks.indexOf(link) + 1).padStart(2, '0')}</span>
                {link.name}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
