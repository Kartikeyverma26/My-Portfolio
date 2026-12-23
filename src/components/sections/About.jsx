import React from 'react'
import { FiMail, FiMapPin, FiArrowUpRight } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import { personalInfo, socialLinks } from '@/data/portfolioData'
import profilePhoto from '../../assets/Profile.jpeg'
import FadeIn from '../ui/FadeIn'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <FadeIn>
        <h2 id="about-heading" className="section-heading">
          <span className="section-heading-word-primary">About</span>{' '}
          <span className="section-heading-word-secondary">me</span>
        </h2>

        <div className="about-grid split-panel">
          <div className="about-profile">
            <img src={profilePhoto} alt={personalInfo.name} loading="lazy" />
            <h3>{personalInfo.name}</h3>
            <span><FiMapPin aria-hidden="true" />GLA University, Mathura</span>
            <a href={`mailto:${personalInfo.email}`}>
              <FiMail aria-hidden="true" />{personalInfo.email}
            </a>
          </div>

          <article className="about-bio">
            <h3>Full-stack development, from interface to database</h3>
            <p>
              I&rsquo;m a final-year <strong>Computer Science student at GLA University</strong>.
              I enjoy turning everyday tasks, like finding an overdue book or checking a shipment,
              into tools people can use without a manual.
            </p>
            <p>
              During my training at KVCH, I built <strong>TradeX</strong> independently.
              I designed the database, wrote the APIs and built a dashboard where an export team
              can manage products, look up clients and track shipments.
            </p>
            <p>
              I&rsquo;m looking for a full-stack role where I can work alongside other developers,
              learn through code reviews and see how people use the features I build.
            </p>
            <aside className="about-practice">
              <SiLeetcode aria-hidden="true" />
              <div>
                <a href={socialLinks.leetcode} target="_blank" rel="noreferrer">
                  How I practice on LeetCode <FiArrowUpRight aria-hidden="true" />
                </a>
                <p>Once I solve a problem, I try a different approach and compare how much time and memory each solution uses.</p>
              </div>
            </aside>
          </article>
        </div>
      </FadeIn>
    </section>
  )
}
