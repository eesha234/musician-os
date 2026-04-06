import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import artist from '../data/artist'

function ShowRow({ show, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        display: 'flex', alignItems: 'center',
        padding: '24px 8px',
        borderBottom: '1px solid rgba(200,169,126,0.08)',
        cursor: 'none',
      }}
    >
      {/* HOVER BG SWEEP */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(200,169,126,0.03)',
              borderLeft: '2px solid var(--accent)',
            }}
          />
        )}
      </AnimatePresence>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', alignItems: 'center', gap: '32px' }}>
        {/* NUMBER */}
        <span style={{
          fontFamily: 'Space Mono', fontSize: '10px', letterSpacing: '2px',
          color: hovered ? 'var(--accent)' : 'var(--muted)',
          transition: 'color 0.3s', minWidth: '28px',
        }}>
          {num}
        </span>

        {/* DATE */}
        <span style={{
          fontFamily: 'Cormorant Garamond', fontSize: '20px', fontWeight: 300,
          color: hovered ? 'var(--accent)' : 'var(--muted)',
          transition: 'color 0.3s', minWidth: '80px',
        }}>
          {show.date}
        </span>

        {/* CITY — big editorial type */}
        <span style={{
          fontFamily: 'Cormorant Garamond',
          fontSize: 'clamp(24px, 3vw, 44px)',
          fontWeight: 300,
          color: hovered ? 'var(--warm-white)' : 'rgba(242,237,232,0.7)',
          letterSpacing: hovered ? '0.05em' : '0',
          transition: 'color 0.3s, letter-spacing 0.5s',
          flex: 1,
        }}>
          {show.city}
        </span>

        {/* VENUE */}
        <span style={{
          fontFamily: 'Space Mono', fontSize: '10px', letterSpacing: '1px',
          color: 'var(--muted)', minWidth: '200px', textAlign: 'right',
        }}>
          {show.venue}
        </span>

        {/* TICKET BUTTON / SOLD OUT */}
        <div style={{ minWidth: '110px', textAlign: 'right' }}>
          {show.soldOut ? (
            <span style={{
              fontFamily: 'Space Mono', fontSize: '9px', letterSpacing: '2px',
              color: 'rgba(200,169,126,0.35)',
              textDecoration: 'line-through', textTransform: 'uppercase',
            }}>
              Sold Out
            </span>
          ) : (
            <a
              href={show.ticketUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                background: 'none',
                border: '1px solid rgba(200,169,126,0.3)',
                color: 'var(--accent)',
                padding: '8px 18px',
                fontFamily: 'Space Mono', fontSize: '9px',
                letterSpacing: '2px', textTransform: 'uppercase',
                cursor: 'none', textDecoration: 'none',
                display: 'inline-block',
                opacity: hovered ? 1 : 0.5,
                transition: 'opacity 0.3s, border-color 0.3s',
                ...(hovered && { borderColor: 'var(--accent)' }),
              }}
            >
              Tickets
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function LiveExperiences() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="live-experiences" ref={ref} style={{
      width: '100%', padding: '128px 0',
      background: 'var(--obsidian)',
    }}>
      <div style={{ padding: '0 64px', maxWidth: '1200px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'Space Mono', fontSize: '10px', letterSpacing: '5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '28px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          Live Experiences
        </motion.div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '64px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: 'Cormorant Garamond', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--warm-white)', lineHeight: 1 }}
          >
            2025 Tour
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}
          >
            {artist.shows.filter(s => !s.soldOut).length} shows available
          </motion.p>
        </div>

        <div>
          {artist.shows.map((show, i) => (
            <ShowRow key={show.id} show={show} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
