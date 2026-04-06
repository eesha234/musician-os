import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import artist from '../data/artist'

// Auto-generate dark gradient backgrounds from the accent color
function makeGradient(color) {
  return `linear-gradient(135deg, #111113 0%, ${color}0d 50%, #0d0d0e 100%)`
}

function AlbumCard({ album, index }) {
  const [hovered, setHovered] = useState(false)
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: hovered ? '360px' : '290px',
        height: '480px',
        background: makeGradient(album.color),
        border: `1px solid ${hovered ? album.color + '40' : 'rgba(255,255,255,0.05)'}`,
        position: 'relative', overflow: 'hidden', cursor: 'none',
        transition: 'width 0.6s cubic-bezier(0.16,1,0.3,1), border-color 0.4s',
      }}
    >
      {/* BACKGROUND NUMBER */}
      <div style={{
        position: 'absolute', top: '20px', right: '20px',
        fontFamily: 'Cormorant Garamond', fontSize: '100px',
        fontWeight: 300, color: `${album.color}10`,
        lineHeight: 1, userSelect: 'none',
      }}>
        {num}
      </div>

      {/* VINYL ANIMATION */}
      <div style={{
        position: 'absolute', top: '60px', left: '50%',
        transform: 'translateX(-50%)',
      }}>
        <motion.div
          animate={{ rotate: hovered ? 360 : 0 }}
          transition={{ duration: 8, repeat: hovered ? Infinity : 0, ease: 'linear' }}
          style={{
            width: '160px', height: '160px', borderRadius: '50%',
            background: `conic-gradient(${album.color}18, transparent, ${album.color}10, transparent, ${album.color}08, transparent)`,
            border: `1px solid ${album.color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {/* Inner rings */}
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: `1px solid ${album.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', border: `1px solid ${album.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: album.color, opacity: 0.35 }} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM CONTENT */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '28px',
        background: 'linear-gradient(to top, rgba(13,13,14,0.98) 0%, rgba(13,13,14,0.7) 60%, transparent 100%)',
      }}>
        <div style={{
          fontFamily: 'Space Mono', fontSize: '9px',
          letterSpacing: '3px', color: album.color,
          textTransform: 'uppercase', marginBottom: '10px', opacity: 0.8,
        }}>
          {album.year} · {album.type}
        </div>

        <div style={{
          fontFamily: 'Cormorant Garamond',
          fontSize: hovered ? '24px' : '20px',
          fontWeight: 300, color: 'var(--warm-white)',
          lineHeight: 1.2, marginBottom: '16px',
          transition: 'font-size 0.4s',
        }}>
          {album.title}
        </div>

        <motion.div
          animate={{ opacity: hovered ? 1 : 0, height: hovered ? 'auto' : 0 }}
          style={{ overflow: 'hidden' }}
        >
          <div style={{
            borderTop: `1px solid ${album.color}25`,
            paddingTop: '16px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontFamily: 'Space Mono', fontSize: '9px', color: 'var(--muted)', letterSpacing: '2px' }}>
              {album.tracks} TRACKS
            </span>
            <a
              href={album.listenUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                background: 'none', border: `1px solid ${album.color}50`,
                color: album.color, padding: '8px 20px',
                fontFamily: 'Space Mono', fontSize: '9px',
                letterSpacing: '2px', textTransform: 'uppercase',
                cursor: 'none', textDecoration: 'none',
                display: 'inline-block',
              }}
            >
              Listen →
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function SonicObjects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section id="sonic-objects" ref={ref} style={{
      width: '100%', overflow: 'hidden',
      padding: '128px 0', background: 'var(--charcoal)',
    }}>
      <div style={{ padding: '0 64px', marginBottom: '64px' }}>
        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'Space Mono', fontSize: '10px', letterSpacing: '5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '28px' }}
        >
          <span style={{ width: '40px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          Sonic Objects
        </motion.div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <motion.h2
            initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ fontFamily: 'Cormorant Garamond', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, letterSpacing: '-0.02em', color: 'var(--warm-white)', lineHeight: 1 }}
          >
            Discography
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--muted)', letterSpacing: '1px' }}
          >
            Hover to explore ↗
          </motion.p>
        </div>
      </div>

      {/* HORIZONTAL SCROLL */}
      <div style={{ display: 'flex', gap: '2px', paddingLeft: '64px', paddingRight: '64px', overflowX: 'auto', scrollbarWidth: 'none', cursor: 'none' }}>
        {artist.albums.map((album, i) => <AlbumCard key={album.id} album={album} index={i} />)}
      </div>
    </section>
  )
}
