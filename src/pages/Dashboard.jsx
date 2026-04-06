import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const songs = [
  { title: 'Midnight Rain', genre: 'Drill', pct: 65, color: 'var(--accent)' },
  { title: "She Don't Know", genre: 'Romantic', pct: 40, color: '#ff4fa0' },
  { title: 'Top Floor', genre: 'Hype', pct: 80, color: 'var(--green)' },
]

const upcomingGigs = [
  { day: '12', month: 'APR', name: 'Jazz Night — Blue Note', pay: '₹8,000', status: 'Confirmed', color: 'var(--green)' },
  { day: '19', month: 'APR', name: 'Corporate — Hilton', pay: '₹18,000', status: 'Action needed', color: '#ff8c42' },
  { day: '3',  month: 'MAY', name: 'Open Mic Headline',  pay: '₹4,000',  status: 'Confirmed', color: 'var(--green)' },
]

const alerts = [
  { text: '₹12,000 pending from DJ Rahul', action: 'Follow up', route: '/payments' },
  { text: 'Contract unsigned — Hilton Apr 19', action: 'Sign now', route: '/payments' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const cardsRef = useRef(null)
  const cardsInView = useInView(cardsRef, { once: true, margin: '-10%' })

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] } },
  })

  const hour = new Date().getHours()
  const timeOfDay = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'

  return (
    <div>

      {/* ── CINEMATIC HERO ───────────────────────────── */}
      <section style={{
        minHeight: '85vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '0 64px 64px',
        position: 'relative', overflow: 'hidden',
        background: 'var(--obsidian)',
      }}>
        {/* ATMOSPHERE */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 60% at 65% 30%, rgba(200,169,126,0.06) 0%, transparent 70%)' }} />

        {/* BIG LETTER */}
        <div style={{ position: 'absolute', right: '4%', top: '8%', fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(160px, 24vw, 320px)', fontWeight: 300, color: 'rgba(200,169,126,0.04)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>
          {user?.name?.charAt(0) || 'A'}
        </div>

        {/* VERTICAL LINE */}
        <motion.div
          initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'absolute', left: '16px', top: '10%', bottom: '10%', width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(200,169,126,0.25), transparent)', transformOrigin: 'top' }}
        />

        {/* TEXT */}
        <motion.div variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } }} initial="hidden" animate="show">
          <motion.div variants={fadeUp(0)} style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '5px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ width: '32px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
            Good {timeOfDay}
          </motion.div>

          <motion.h1 variants={fadeUp(0.05)} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(56px, 9vw, 120px)', fontWeight: 300, lineHeight: 0.92, letterSpacing: '-0.02em', color: 'var(--warm-white)', marginBottom: '28px' }}>
            {user?.name || 'Artist'}<br />
            <em style={{ color: 'var(--accent)', fontStyle: 'italic' }}>Command</em><br />
            Center
          </motion.h1>

          <motion.p variants={fadeUp(0.1)} style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.8, maxWidth: '340px', marginBottom: '36px', fontWeight: 300 }}>
            Your music career at a glance. Everything that matters, right here.
          </motion.p>

          {/* ALERTS */}
          <motion.div variants={fadeUp(0.15)} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '520px' }}>
            {alerts.map((a, i) => (
              <div key={i} style={{ background: 'rgba(200,169,126,0.06)', border: '1px solid rgba(200,169,126,0.15)', borderRadius: '10px', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: '13px', color: 'var(--warm-white)' }}>{a.text}</span>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate(a.route)} style={{ flexShrink: 0 }}>{a.action} →</button>
              </div>
            ))}
          </motion.div>

          {/* SCROLL HINT */}
          <motion.div
            variants={fadeUp(0.3)}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '48px', cursor: 'none' }}
            onClick={() => cardsRef.current?.scrollIntoView({ behavior: 'smooth' })}
          >
            <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }} style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
            <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '3px', color: 'var(--muted)', textTransform: 'uppercase' }}>Your stats below</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── CARDS SECTION ────────────────────────────── */}
      <section ref={cardsRef} style={{ padding: '80px 64px', background: 'var(--charcoal)', borderTop: '1px solid rgba(200,169,126,0.06)' }}>

        {/* SECTION LABEL */}
        <motion.div
          initial={{ opacity: 0 }} animate={cardsInView ? { opacity: 1 } : {}} transition={{ duration: 1 }}
          style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '14px' }}
        >
          <span style={{ width: '32px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
          Your Numbers
        </motion.div>

        {/* STAT CARDS */}
        <motion.div
          className="grid-4"
          style={{ marginBottom: '40px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={cardsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {[
            { label: 'This Month',       num: '₹38,400', change: '↑ 22% vs last month', color: 'var(--green)' },
            { label: 'Pending Pay',      num: '₹12,000', change: '⚠ Follow up now',     color: '#ff8c42' },
            { label: 'Upcoming Gigs',    num: '4',       change: 'Next: Apr 12',         color: 'var(--muted)' },
            { label: 'Songs In Progress',num: '3',       change: '1 needs attention',    color: 'var(--accent2)' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              className="stat-card"
              initial={{ opacity: 0, y: 24 }}
              animate={cardsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="stat-label">{s.label}</div>
              <div className="stat-num" style={{ fontSize: '30px' }}>{s.num}</div>
              <div className="stat-change" style={{ color: s.color }}>{s.change}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* SONGS + GIGS */}
        <motion.div
          className="grid-2"
          initial={{ opacity: 0, y: 40 }}
          animate={cardsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* SONGS IN PROGRESS */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300 }}>⏳ In Progress</div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/profile')}>View all</button>
            </div>
            {songs.map(s => (
              <div key={s.title} style={{ padding: '12px 0', borderBottom: '1px solid rgba(200,169,126,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '14px' }}>{s.title}</div>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'var(--muted)', marginTop: '2px' }}>{s.genre}</div>
                  </div>
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: s.color }}>{s.pct}%</span>
                </div>
                <div style={{ height: '3px', background: 'var(--surface2)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${s.pct}%`, height: '100%', background: s.color, borderRadius: '2px' }} />
                </div>
              </div>
            ))}
          </div>

          {/* UPCOMING GIGS */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300 }}>📅 Upcoming Gigs</div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/gigs')}>+ Add</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {upcomingGigs.map(g => (
                <div key={g.name} className="card-sm" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ textAlign: 'center', minWidth: '44px' }}>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: 300, color: 'var(--accent2)', lineHeight: 1 }}>{g.day}</div>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', color: 'var(--muted)', letterSpacing: '1px' }}>{g.month}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', fontWeight: 500 }}>{g.name}</div>
                    <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'var(--muted)', marginTop: '3px' }}>{g.pay}</div>
                  </div>
                  <span className="tag" style={{ background: `${g.color}15`, color: g.color, fontSize: '10px' }}>{g.status}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
