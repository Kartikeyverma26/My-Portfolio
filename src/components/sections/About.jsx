import React from 'react'
import { FiMapPin, FiMail, FiUser, FiCode, FiZap, FiUsers } from 'react-icons/fi'
import { personalInfo } from '@/data/portfolioData'
import profilePhoto from "../../assets/Profile.jpeg";
import FadeIn from '../ui/FadeIn'

const infoRow = { display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.875rem', color: 'hsl(var(--muted-foreground))' }
const iconStyle = { color: 'hsl(var(--primary))', flexShrink: 0 }

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 px-5 sm:px-8 bg-card">
      <FadeIn className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col items-center text-center gap-4">
          <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground max-w-3xl">
            <span className="section-heading-word-primary">About</span>{' '}
            <span className="section-heading-word-secondary">me</span>
          </h2>
          <p className="section-description">
            Curiosity, practical problem-solving, and thoughtful software development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.7fr] gap-6 sm:gap-8 items-stretch">
          <div className="rounded-xl p-5 sm:p-6 panel-hover h-full">
            <div className="relative mx-auto w-full max-w-[15rem] aspect-square rounded-2xl overflow-hidden mb-5"
              style={{
                background: 'linear-gradient(135deg, hsl(var(--primary) / 0.3), hsl(var(--primary) / 0.05))',
                border: '1px solid hsl(var(--primary) / 0.2)',
                boxShadow: '0 8px 32px hsl(var(--primary) / 0.15)',
              }}
            >
              <img src={profilePhoto} alt={personalInfo.name} className="w-full h-full object-cover" />
            </div>

            <div className="text-center mb-5">
              <p className="font-semibold text-foreground text-lg">{personalInfo.name}</p>
              <p className="text-sm text-muted-foreground mt-1">{personalInfo.title}</p>
            </div>

            <div
              className="w-full rounded-lg p-4 space-y-3"
              style={{ border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background) / 0.45)' }}
            >
              <div style={infoRow}>
                <FiMapPin size={14} style={iconStyle} />
                {personalInfo.location}
              </div>
              <div style={infoRow}>
                <FiMail size={14} style={iconStyle} />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="truncate"
                  style={{ transition: 'color 0.15s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'hsl(var(--primary))')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                >
                  {personalInfo.email}
                </a>
              </div>
              <div style={infoRow}>
                <FiUser size={14} style={iconStyle} />
                Open to opportunities
              </div>
            </div>
          </div>

          <div className="h-full flex flex-col gap-6">
            <div
              className="rounded-xl p-6 sm:p-8 panel-hover flex-1"
              style={{ border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">HOW I BUILD</p>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4">
                I turn ideas into experiences, and complexity into simplicity.
              </h3>
              <p className="about-story-copy text-muted-foreground">
                I'm Kartikey Verma, a Computer Science student at GLA University and a Full-Stack Developer passionate about engineering impactful digital products. I enjoy solving problems, exploring ideas, and building applications that combine functionality with thoughtful design.
              </p>
              <p className="about-story-copy text-muted-foreground mt-4">
                Working across React, Java, Spring Boot, JavaScript, and MySQL, I build end-to-end web applications with a focus on clean architecture, efficient APIs, and seamless user experiences. I continuously strengthen my DSA and problem-solving skills while exploring better ways to design, develop, and deliver reliable software.
              </p>
              <p className="about-story-copy text-muted-foreground mt-4">
                I believe great engineering is built on curiosity, consistency, and attention to detail. My focus is on continuous growth, meaningful projects, and creating software that makes a difference.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Featured projects', value: '3', icon: FiCode },
                { label: 'Current CGPA', value: '8.03', icon: FiZap },
                { label: 'Graduating', value: '2027', icon: FiUsers },
              ].map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl p-5 panel-hover"
                  style={{ border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))' }}
                >
                  <Icon size={18} style={{ color: 'hsl(var(--primary))' }} />
                  <p className="text-2xl font-bold text-foreground mt-3 mb-1">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
      <style>{`
        .about-story-copy {
          font-family: var(--app-font-sans);
          font-size: 0.8125rem;
          font-weight: 400;
          line-height: 1.75;
        }
        @media (min-width: 640px) {
          .about-story-copy {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </section>
  )
}
