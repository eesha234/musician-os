import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import artist from '../data/artist'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] } },
})

export default function Origin() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { origin } = artist

  return (
    <section id="origin" ref={ref} style={{
      position: 'relative', width: '100%',
      overflow: 'hidden', padding: '128px 0',
      background: 'var(--obsidian)',
    }}>
      {/* LARGE BG WORD */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: 'clamp(100px, 20vw, 260px)',
        fontWeight: 300, color: 'rgba(200,169,126,0.025)',
        whiteSpace: 'nowrap', pointerEvents: 'none',
        userSelect: 'none', letterSpacing: '-0.04em',
      }}>
        ORIGIN
      </div>

      <div style={{ position: 'relative', zIndex: 10, padding: '0 64px', maxWidth: '1400px', margin: '0 auto' }}>

        {/* LABEL */}
        <motion.div
          variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}
          style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            fontFamily: 'Space Mono', fontSize: '10px',
            letterSpacing: '5px', color: 'var(--accent)',
            textTransform: 'uppercase', marginBottom: '80px',
          }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          The Origin
          <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0' }}>

          {/* LEFT */}
          <div style={{ paddingRight: '64px' }}>
            <motion.h2
              variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(32px, 4vw, 64px)',
                fontWeight: 300, lineHeight: 1.15,
                letterSpacing: '-0.01em', color: 'var(--warm-white)',
                marginBottom: '60px', fontStyle: 'italic',
              }}
            >
              {origin.quote}
            </motion.h2>

            {/* DECORATIVE FRAME — where photo would go, but artistic */}
            <motion.div
              variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{
                width: '100%', aspectRatio: '4/5',
                position: 'relative', overflow: 'hidden',
                border: '1px solid rgba(200,169,126,0.1)',
              }}
            >
              {/* Atmospheric gradient fills */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `
                  radial-gradient(ellipse 80% 80% at 50% 30%, rgba(200,169,126,0.06) 0%, transparent 70%),
                  linear-gradient(160deg, var(--surface) 0%, var(--obsidian) 100%)
                `,
              }} />
              {/* Large initial letter */}
              <div style={{
                position: 'absolute', inset: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(120px, 18vw, 220px)',
                  fontWeight: 300, color: 'rgba(200,169,126,0.08)',
                  fontStyle: 'italic', lineHeight: 1,
                  userSelect: 'none',
                }}>
                  {artist.name.charAt(0)}
                </span>
              </div>
              {/* Corner lines */}
              {[
                { top: '16px', left: '16px', borderTop: '1px solid rgba(200,169,126,0.2)', borderLeft: '1px solid rgba(200,169,126,0.2)', width: '40px', height: '40px' },
                { top: '16px', right: '16px', borderTop: '1px solid rgba(200,169,126,0.2)', borderRight: '1px solid rgba(200,169,126,0.2)', width: '40px', height: '40px' },
                { bottom: '16px', left: '16px', borderBottom: '1px solid rgba(200,169,126,0.2)', borderLeft: '1px solid rgba(200,169,126,0.2)', width: '40px', height: '40px' },
                { bottom: '16px', right: '16px', borderBottom: '1px solid rgba(200,169,126,0.2)', borderRight: '1px solid rgba(200,169,126,0.2)', width: '40px', height: '40px' },
              ].map((style, i) => (
                <div key={i} style={{ position: 'absolute', ...style }} />
              ))}
            </motion.div>
          </div>

          {/* RIGHT */}
          <div style={{ paddingLeft: '64px', paddingTop: '120px' }}>
            <motion.div
              variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{ fontFamily: 'Space Mono', fontSize: '10px', letterSpacing: '3px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '24px' }}
            >
              {origin.chapterLabel}
            </motion.div>

            <motion.p
              variants={fadeUp(0.4)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{ fontSize: '16px', lineHeight: 1.9, color: 'var(--warm-white)', fontWeight: 300, marginBottom: '24px', whiteSpace: 'pre-line' }}
            >
              {origin.paragraph1}
            </motion.p>

            <motion.p
              variants={fadeUp(0.5)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{ fontSize: '15px', lineHeight: 1.9, color: 'var(--muted)', fontWeight: 300, marginBottom: '40px', whiteSpace: 'pre-line' }}
            >
              {origin.paragraph2}
            </motion.p>

            {/* STATS */}
            <motion.div
              variants={fadeUp(0.6)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{
                borderTop: '1px solid rgba(200,169,126,0.15)',
                paddingTop: '32px',
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px',
              }}
            >
              {origin.stats.map(({ num, label }) => (
                <div key={label}>
                  <div style={{ fontFamily: 'Cormorant Garamond', fontSize: '40px', fontWeight: 300, color: 'var(--accent)', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontFamily: 'Space Mono', fontSize: '9px', letterSpacing: '2px', color: 'var(--muted)', textTransform: 'uppercase', marginTop: '6px' }}>{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
