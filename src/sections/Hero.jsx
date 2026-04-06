import { motion } from 'framer-motion'
import artist from '../data/artist'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.6 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section id="hero" style={{
      position: 'relative', width: '100%', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      overflow: 'hidden', background: 'var(--obsidian)',
    }}>
      {/* ATMOSPHERE */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 80% 60% at 65% 30%, rgba(200,169,126,0.07) 0%, transparent 70%),
          radial-gradient(ellipse 40% 40% at 20% 80%, rgba(200,169,126,0.04) 0%, transparent 60%)
        `,
      }} />

      {/* VERTICAL LINE */}
      <motion.div
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', left: '16px', top: '15%', bottom: '15%',
          width: '1px',
          background: 'linear-gradient(to bottom, transparent, rgba(200,169,126,0.3), transparent)',
          transformOrigin: 'top',
        }}
      />

      {/* BIG DECORATIVE LETTER */}
      <div style={{
        position: 'absolute', right: '5%', top: '10%',
        fontFamily: 'Cormorant Garamond, serif',
        fontSize: 'clamp(200px, 30vw, 400px)',
        fontWeight: 300, lineHeight: 1,
        color: 'rgba(200,169,126,0.04)',
        userSelect: 'none', pointerEvents: 'none',
        letterSpacing: '-0.05em',
      }}>
        {artist.name.charAt(0)}
      </div>

      {/* HERO TEXT */}
      <motion.div
        variants={stagger} initial="hidden" animate="show"
        style={{ position: 'relative', zIndex: 10, padding: '0 64px 80px' }}
      >
        <motion.div variants={fadeUp} style={{
          fontFamily: 'Space Mono, monospace',
          fontSize: '10px', letterSpacing: '5px',
          color: 'var(--accent)', textTransform: 'uppercase',
          marginBottom: '24px',
          display: 'flex', alignItems: 'center', gap: '16px',
        }}>
          <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          New Album Out Now
        </motion.div>

        <motion.h1 variants={fadeUp} style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(64px, 11vw, 150px)',
          fontWeight: 300, lineHeight: 0.9,
          letterSpacing: '-0.02em',
          color: 'var(--warm-white)', maxWidth: '800px',
        }}>
          {artist.tagline.split(' ').map((word, i, arr) => (
            i === Math.floor(arr.length / 2)
              ? <span key={i}><em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>{word}</em><br /></span>
              : <span key={i}>{word}{i < arr.length - 1 && i !== Math.floor(arr.length / 2) - 1 ? ' ' : ''}</span>
          ))}
        </motion.h1>

        <motion.div variants={fadeUp} style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginTop: '48px', maxWidth: '800px',
        }}>
          <p style={{
            fontSize: '13px', lineHeight: 1.8,
            color: 'var(--muted)', maxWidth: '260px', fontWeight: 300,
          }}>
            {artist.heroSubtitle}
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={() => window.open(artist.albums[0]?.listenUrl, '_blank')}
            style={{
              background: 'transparent',
              border: '1px solid rgba(200,169,126,0.4)',
              color: 'var(--accent2)', padding: '14px 36px',
              fontFamily: 'Space Mono, monospace', fontSize: '11px',
              letterSpacing: '3px', textTransform: 'uppercase',
              cursor: 'none', transition: 'all 0.4s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(200,169,126,0.08)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(200,169,126,0.4)' }}
          >
            Listen Now
          </motion.button>
        </motion.div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        style={{
          position: 'absolute', bottom: '32px', right: '48px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
        />
        <span style={{ fontFamily: 'Space Mono', fontSize: '8px', letterSpacing: '3px', color: 'var(--muted)', textTransform: 'uppercase' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
