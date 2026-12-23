import React from 'react'
import FadeIn from '../ui/FadeIn'
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { personalInfo, socialLinks } from '@/data/portfolioData'

const links = [
  { Icon: FiGithub, href: socialLinks.github, label: 'GitHub' },
  { Icon: FiLinkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
  { Icon: SiLeetcode, href: socialLinks.leetcode, label: 'LeetCode' },
  { Icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })

  return (
    <footer
      className="site-footer py-10 px-6"
      style={{ borderTop: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
    >
      <FadeIn>
        <div className="footer-content flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold text-foreground mb-0.5">
              {personalInfo.name}
              <span style={{ color: 'hsl(var(--primary))' }}>.</span>
            </p>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {links.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="icon-button"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="icon-button"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </FadeIn>
    </footer>
  )
}
