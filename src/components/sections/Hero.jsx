import React from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import FadeIn, { shouldAnimateFirstVisit } from '../ui/FadeIn'

const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

const handleTitlePointerMove = (event) => {
  if (event.pointerType === 'touch') return

  const rect = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5

  event.currentTarget.style.setProperty('--hero-rx', `${(-y * 2.4).toFixed(2)}deg`)
  event.currentTarget.style.setProperty('--hero-ry', `${(x * 2.4).toFixed(2)}deg`)
}

const resetTitlePointer = (event) => {
  event.currentTarget.style.setProperty('--hero-rx', '0deg')
  event.currentTarget.style.setProperty('--hero-ry', '0deg')
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center px-5 sm:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-background"
    >
      <FadeIn className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="hero-atmosphere absolute inset-0 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="hero-availability mb-6">
            <span className="availability-dot" />
            Open to software engineering internships
          </p>

          <h1
            className={`hero-title mx-auto mb-6 font-bold leading-[1.05] text-foreground ${shouldAnimateFirstVisit ? 'hero-first-visit' : ''}`}
            aria-label="Hi, I'm Kartikey Verma"
            onPointerMove={handleTitlePointerMove}
            onPointerLeave={resetTitlePointer}
          >
            <span className="hero-word hero-greeting hero-hi">Hi,</span>
            <span className="hero-word hero-greeting hero-im">I’m</span>
            <span className="hero-word hero-name-word hero-kartikey">Kartikey</span>
            <span className="hero-word hero-name-word hero-verma">Verma</span>
          </h1>

          <p className="hero-tagline mx-auto mb-7 text-sm sm:text-base text-muted-foreground">
            Full-Stack Developer | Computer Science Student
          </p>
          
          <div className="hero-actions">
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects') }} className="btn-primary">
              Explore projects <FiArrowUpRight size={16} />
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }} className="btn-secondary">
              Contact me
            </a>
          </div>
        </div>
      </FadeIn>
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        .hero-atmosphere { inset: -15% -10%; background: radial-gradient(ellipse at 50% 42%, hsl(var(--primary) / 0.09), transparent 48%), radial-gradient(ellipse at 28% 60%, hsl(var(--accent) / 0.055), transparent 42%); }
        .hero-kicker { display: flex; flex-wrap: wrap; align-items: center; gap: 0.7rem; color: hsl(var(--muted-foreground)); font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
        .hero-kicker span { width: 1.5rem; height: 1px; background: linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent))); }
        .hero-title {
          position: relative;
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.18em;
          max-width: none;
          font-size: clamp(2.5rem, 6vw, 5rem);
          letter-spacing: -0.045em;
          white-space: nowrap;
          perspective: 900px;
          transform: perspective(900px) rotateX(var(--hero-rx, 0deg)) rotateY(var(--hero-ry, 0deg));
          transform-style: preserve-3d;
          transition: transform 480ms cubic-bezier(0.2, 0.75, 0.2, 1);
          will-change: transform;
        }
        .hero-title::after {
          position: absolute;
          bottom: -0.55rem;
          left: 50%;
          width: 2.8rem;
          height: 2px;
          border-radius: 999px;
          background: linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--secondary)));
          content: '';
          opacity: 0;
          transform: translateX(-50%) scaleX(0);
          transition: opacity 260ms ease, transform 420ms cubic-bezier(0.2, 0.75, 0.2, 1);
        }
        .hero-title:hover::after { opacity: 0.85; transform: translateX(-50%) scaleX(1); }
        .hero-tagline { max-width: 42rem; line-height: 1.75; }
        .hero-greeting { display: inline-block; color: hsl(var(--muted-foreground)); font-size: 1em; font-weight: 700; letter-spacing: inherit; line-height: 1.05; }
        .hero-name-word { background-image: linear-gradient(105deg, #c4b5fd 0%, #a78bfa 30%, #7dd3fc 67%, #67e8f9 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-word {
          display: inline-block;
          transform-origin: center bottom;
          transition: transform 420ms cubic-bezier(0.2, 0.75, 0.2, 1), filter 420ms ease, text-shadow 420ms ease;
          will-change: transform;
        }
        .hero-title:hover .hero-hi { transform: translateY(-5px) rotate(-2deg) !important; }
        .hero-title:hover .hero-im { transform: translateY(-3px) !important; transition-delay: 35ms; }
        .hero-title:hover .hero-kartikey { transform: translateY(-7px) !important; transition-delay: 70ms; text-shadow: 0 12px 28px hsl(var(--primary) / 0.28); }
        .hero-title:hover .hero-verma { transform: translateY(-7px) !important; transition-delay: 105ms; text-shadow: 0 12px 28px hsl(var(--secondary) / 0.25); }
        .hero-word:hover { filter: brightness(1.12) !important; }
        .hero-first-visit .hero-word { opacity: 0; transform: translateY(28px) rotateX(-38deg); filter: blur(8px); }
        .fade-in-section.is-visible .hero-first-visit .hero-word { animation: hero-word-in 700ms cubic-bezier(0.2, 0.75, 0.2, 1) forwards; }
        .fade-in-section.is-visible .hero-first-visit .hero-hi { animation-delay: 80ms; }
        .fade-in-section.is-visible .hero-first-visit .hero-im { animation-delay: 310ms; }
        .fade-in-section.is-visible .hero-first-visit .hero-kartikey { animation-delay: 540ms; }
        .fade-in-section.is-visible .hero-first-visit .hero-verma { animation-delay: 770ms; }
        @keyframes hero-word-in { to { opacity: 1; transform: translateY(0) rotateX(0deg); filter: blur(0); } }
        .hero-availability { display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.5rem 0.85rem; border: 1px solid hsl(var(--border)); border-radius: 9999px; background: hsl(var(--card) / 0.72); color: hsl(var(--muted-foreground)); font-size: 0.78rem; font-weight: 400; }
        .availability-dot { width: 0.55rem; height: 0.55rem; border-radius: 50%; background: hsl(var(--primary)); box-shadow: 0 0 14px hsl(var(--primary) / 0.65); flex-shrink: 0; }
        .hero-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0.8rem; }
        .fade-in-section.is-visible .hero-first-visit ~ p,
        .fade-in-section.is-visible .hero-first-visit ~ .hero-actions { animation: hero-support-in 700ms cubic-bezier(0.2, 0.75, 0.2, 1) both; }
        .fade-in-section.is-visible .hero-first-visit ~ p { animation-delay: 1.32s; }
        .fade-in-section.is-visible .hero-first-visit ~ .hero-actions { animation-delay: 1.5s; }
        @keyframes hero-support-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 640px) {
          .hero-title {
            flex-wrap: wrap;
            max-width: 20rem;
            font-size: clamp(1.55rem, 7vw, 3.2rem);
            row-gap: 0.08em;
          }
          .hero-kicker { max-width: 20rem; margin-inline: auto; justify-content: center; line-height: 1.8; }
          .hero-actions { flex-direction: column; width: 100%; gap: 0.65rem; }
          .hero-actions .btn-primary,
          .hero-actions .btn-secondary { width: min(100%, 19rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-title { transform: none !important; transition: none !important; }
          .hero-title:hover .hero-word,
          .hero-word:hover { transform: none !important; filter: none !important; text-shadow: none !important; }
          .hero-first-visit .hero-word,
          .fade-in-section.is-visible .hero-first-visit ~ p,
          .fade-in-section.is-visible .hero-first-visit ~ .hero-actions { animation: none !important; opacity: 1; transform: none; filter: none; }
        }
      `}</style>
    </section>
  )
}
