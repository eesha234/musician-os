import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import artist from '../data/artist'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '22px 64px',
          background: scrolled ? 'rgba(13,13,14,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,169,126,0.08)' : 'none',
          transition: 'all 0.6s ease',
        }}
      >
        <div onClick={() => navigate('/')} style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '22px', letterSpacing: '0.1em', color: 'var(--accent)', cursor: 'none' }}>
          Amplify
        </div>

        <ul style={{ display: 'flex', gap: '40px', listStyle: 'none', alignItems: 'center' }}>
          {artist.navLinks.map(({ label, id }) => (
            <li key={id}>
              <button onClick={() => scrollTo(id)} style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'none', transition: 'color .3s' }} onMouseEnter={e => e.target.style.color = 'var(--warm-white)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                {label}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => navigate('/login')} style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'none', transition: 'color .3s' }} onMouseEnter={e => e.target.style.color = 'var(--warm-white)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
              Login
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/signup')} className="btn btn-ghost btn-sm" style={{ fontFamily: 'Space Mono, monospace', cursor: 'none' }}>
              Join Free
            </button>
          </li>
        </ul>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(13,13,14,0.97)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '40px' }}>
            {artist.navLinks.map(({ label, id }, i) => (
              <motion.button key={id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} onClick={() => scrollTo(id)} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '36px', fontWeight: 300, color: 'var(--warm-white)', background: 'none', border: 'none', cursor: 'none' }}>
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
