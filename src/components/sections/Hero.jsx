import React from 'react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { socialLinks } from '@/data/portfolioData'
import StackDiagram from './StackDiagram'
import FadeIn from '../ui/FadeIn'

const profiles = [
  { label: 'GitHub', href: socialLinks.github, Icon: FiGithub },
  { label: 'LinkedIn', href: socialLinks.linkedin, Icon: FiLinkedin },
  { label: 'LeetCode', href: socialLinks.leetcode, Icon: SiLeetcode },
]

export default function Hero() {
  return (
    <section id="home" className="home-page">
      <FadeIn className="hero-layout">
        <div className="hero-copy">
          <p className="hero-role"><span />Full&#8209;Stack Developer</p>
          <h1 className="hero-title">
            Kartikey <span className="section-heading-word-secondary">Verma</span>
          </h1>
          <p className="hero-intro">I&rsquo;m a Computer Science student who builds web apps that make everyday tasks easier.</p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-secondary">Get in Touch</a>
          </div>
          <div className="hero-availability">
            <span>Open to internships &amp; jobs</span>
            <div className="hero-profiles">
              {profiles.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <StackDiagram />
      </FadeIn>
    </section>
  )
}
