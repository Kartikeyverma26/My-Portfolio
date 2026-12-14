import React, { useState } from 'react'
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'
import { toast } from 'sonner'
import { personalInfo, socialLinks } from '@/data/portfolioData'
import emailjs from '@emailjs/browser'
import FadeIn from '../ui/FadeIn'

const inputStyle = {
  width: '100%',
  borderRadius: '0.75rem',
  border: '1px solid hsl(var(--border))',
  backgroundColor: 'hsl(var(--card))',
  padding: '0.625rem 1rem',
  fontSize: '0.875rem',
  color: 'hsl(var(--foreground))',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
}

function Input({ style, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      style={{
        ...inputStyle,
        ...style,
        borderColor: focused ? 'hsl(var(--primary) / 0.6)' : 'hsl(var(--border))',
        boxShadow: focused ? '0 0 0 2px hsl(var(--primary) / 0.2)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

function Textarea({ style, ...props }) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      style={{
        ...inputStyle,
        ...style,
        resize: 'none',
        borderColor: focused ? 'hsl(var(--primary) / 0.6)' : 'hsl(var(--border))',
        boxShadow: focused ? '0 0 0 2px hsl(var(--primary) / 0.2)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: 'hsl(var(--muted-foreground))',
  marginBottom: '0.375rem',
}

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      //import emailjs from '@emailjs/browser'
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        e.currentTarget,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      await new Promise((r) => setTimeout(r, 1200))
      toast.success("Message sent! I'll get back to you soon.")
      e.target.reset()
    } catch {
      toast.error('Something went wrong. Please email me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactLinks = [
    { Icon: FiMail,     label: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { Icon: FiGithub,   label: 'GitHub',            href: socialLinks.github },
    { Icon: FiLinkedin, label: 'LinkedIn',           href: socialLinks.linkedin },
  ]

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 px-5 sm:px-8 bg-background"
    >
      <FadeIn className="max-w-6xl mx-auto w-full">
        <h2 className="section-heading text-3xl sm:text-4xl font-bold text-foreground">
          <span className="section-heading-word-primary">Let’s talk</span>{' '}
          <span className="section-heading-word-secondary">about what’s next</span>
        </h2>
        <p className="section-description">
          Have an internship opportunity, a project idea, or a question? Send me a message and I’ll get back to you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          <div
            className="rounded-xl p-5 sm:p-7 panel-hover"
            style={{ border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
          >
            <h3 className="text-base font-semibold text-foreground mb-3">Start a conversation</h3>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'hsl(var(--muted-foreground))' }}>
              I’m open to software development internships and thoughtful project collaborations. Reach out through any of the links below or use the form.
            </p>
            <div className="space-y-2">
              {contactLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact-link flex items-center gap-3 text-sm p-3 rounded-lg"
                  style={{
                    color: 'hsl(var(--muted-foreground))',
                    transition: 'all 180ms ease',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: 'hsl(var(--primary) / 0.1)',
                      border: '1px solid hsl(var(--primary) / 0.2)',
                    }}
                  >
                    <Icon size={16} style={{ color: 'hsl(var(--primary))' }} />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl p-5 sm:p-7 space-y-5 panel-hover"
            style={{ border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label style={labelStyle}>Name</label>
                <Input type="text" name="user_name" required placeholder="Your name" />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <Input type="email" name="user_email" required placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Subject</label>
              <Input type="text" name="subject" placeholder="What's this about?" />
            </div>
            <div>
              <label style={labelStyle}>Message</label>
              <Textarea name="message" required rows={5} placeholder="What's on your mind..." />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full gap-2"
              style={{ justifyContent: 'center', padding: '0.75rem 1.5rem' }}
            >
              {isSubmitting ? (
                <>
                  <span
                    style={{
                      width: '1rem',
                      height: '1rem',
                      border: '2px solid hsl(var(--primary-foreground) / 0.3)',
                      borderTopColor: 'hsl(var(--primary-foreground))',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite',
                      display: 'inline-block',
                    }}
                  />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend size={14} />
                  Send Message
                </>
              )}
            </button>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </form>
        </div>
      </FadeIn>
    </section>
  )
}
