import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import artist from '../data/artist'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] },
  })

  return (
    <>
      <section id="contact" ref={ref} style={{
        width: '100%', padding: '128px 0',
        background: 'var(--charcoal)', position: 'relative', overflow: 'hidden',
      }}>
        {/* LARGE BG TEXT */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none', userSelect: 'none',
        }}>
          <span style={{
            fontFamily: 'Cormorant Garamond',
            fontSize: 'clamp(80px, 18vw, 220px)',
            fontWeight: 300, color: 'rgba(200,169,126,0.025)',
            letterSpacing: '-0.04em', whiteSpace: 'nowrap',
          }}>
            CONNECT
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 10, padding: '0 64px', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>

          <motion.div {...fadeUp(0)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '16px', fontFamily: 'Space Mono', fontSize: '10px',
            letterSpacing: '5px', color: 'var(--accent)', textTransform: 'uppercase',
            marginBottom: '40px',
          }}>
            <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
            Contact
            <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          </motion.div>

          <motion.h2 {...fadeUp(0.1)} style={{
            fontFamily: 'Cormorant Garamond',
            fontSize: 'clamp(40px, 7vw, 88px)',
            fontWeight: 300, letterSpacing: '-0.02em',
            color: 'var(--warm-white)', lineHeight: 1.05, marginBottom: '24px',
          }}>
            Let's create something<br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>extraordinary</em>
          </motion.h2>

          <motion.p {...fadeUp(0.2)} style={{
            fontSize: '14px', lineHeight: 1.8, color: 'var(--muted)',
            maxWidth: '400px', margin: '0 auto 48px', fontWeight: 300,
          }}>
            For bookings, collaborations, press inquiries, and everything in between.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div {...fadeUp(0.3)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href={`mailto:${artist.email}`}
              style={{
                background: 'var(--accent)', color: 'var(--obsidian)',
                padding: '16px 40px', fontFamily: 'Space Mono',
                fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase',
                textDecoration: 'none', display: 'inline-block',
                transition: 'background 0.4s', cursor: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--accent2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
            >
              {artist.email}
            </a>
            <a
              href={`mailto:${artist.email}?subject=Booking Inquiry`}
              style={{
                background: 'transparent',
                border: '1px solid rgba(200,169,126,0.3)',
                color: 'var(--accent2)', padding: '16px 40px',
                fontFamily: 'Space Mono', fontSize: '11px',
                letterSpacing: '3px', textTransform: 'uppercase',
                textDecoration: 'none', display: 'inline-block',
                transition: 'all 0.4s', cursor: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,169,126,0.06)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(200,169,126,0.3)' }}
            >
              {artist.bookingLabel} →
            </a>
          </motion.div>

          {/* SOCIALS */}
          <motion.div
            {...fadeUp(0.4)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '40px', flexWrap: 'wrap',
              marginTop: '64px',
              borderTop: '1px solid rgba(200,169,126,0.08)', paddingTop: '40px',
            }}
          >
            {artist.socials.filter(s => s.url).map(({ label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontFamily: 'Space Mono', fontSize: '9px',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  color: 'var(--muted)', textDecoration: 'none',
                  transition: 'color 0.3s', cursor: 'none',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                onMouseLeave={e => e.target.style.color = 'var(--muted)'}
              >
                {label}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: 'var(--obsidian)',
        borderTop: '1px solid rgba(200,169,126,0.06)',
        padding: '28px 64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: 'Cormorant Garamond', fontSize: '20px', fontStyle: 'italic', color: 'var(--accent)', letterSpacing: '0.1em' }}>
          {artist.name}
        </span>
        <span style={{ fontFamily: 'Space Mono', fontSize: '9px', letterSpacing: '2px', color: 'var(--muted)' }}>
          © {new Date().getFullYear()} · All Rights Reserved
        </span>
        <span style={{ fontFamily: 'Space Mono', fontSize: '9px', letterSpacing: '2px', color: 'var(--muted)' }}>
          Crafted with intention
        </span>
      </footer>
    </>
  )
}
