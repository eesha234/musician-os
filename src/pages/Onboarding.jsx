import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const steps = ['Your Sound', 'Your Stage', 'Your Links']

const genres = ['Indie', 'Jazz', 'Hip-Hop', 'Electronic', 'Classical', 'Folk', 'R&B', 'Rock', 'Pop', 'Cinematic', 'Drill', 'Fusion']
const instruments = ['Vocals', 'Guitar', 'Piano', 'Drums', 'Bass', 'Violin', 'Saxophone', 'Trumpet', 'Producer', 'DJ']

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ genre: [], instruments: [], city: '', bio: '', instagram: '', spotify: '' })
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()

  const toggle = (key, val) => setData(d => ({
    ...d,
    [key]: d[key].includes(val) ? d[key].filter(x => x !== val) : [...d[key], val],
  }))

  const finish = () => {
    updateUser(data)
    navigate('/profile')
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--obsidian)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
      <div style={{ width: '100%', maxWidth: '560px' }}>

        {/* WELCOME LINE */}
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '22px', color: 'var(--accent)', letterSpacing: '0.1em', marginBottom: '40px' }}>
          Hey, {user?.name} 👋
        </div>

        {/* PROGRESS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '52px' }}>
          {steps.map((s, i) => (
            <div key={i} style={{ flex: 1 }}>
              <div style={{ height: '2px', background: i <= step ? 'var(--accent)' : 'rgba(200,169,126,0.12)', borderRadius: '2px', transition: 'background .5s', marginBottom: '8px' }} />
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase', color: i <= step ? 'var(--accent)' : 'var(--muted2)', transition: 'color .5s' }}>{s}</div>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">

          {/* STEP 1 — SOUND */}
          {step === 0 && (
            <motion.div key="s0" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -20 }}>
              <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '44px', fontWeight: 300, color: 'var(--warm-white)', marginBottom: '8px', lineHeight: 1 }}>What's your sound?</h1>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '36px', lineHeight: 1.7 }}>This shows on your public profile. Pick everything that fits.</p>

              <div className="input-group">
                <label className="input-label">Your Genres</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {genres.map(g => (
                    <button key={g} onClick={() => toggle('genre', g)} style={{ padding: '9px 18px', border: `1px solid ${data.genre.includes(g) ? 'var(--accent)' : 'rgba(200,169,126,0.15)'}`, background: data.genre.includes(g) ? 'rgba(200,169,126,0.1)' : 'transparent', color: data.genre.includes(g) ? 'var(--accent2)' : 'var(--muted)', borderRadius: '50px', fontSize: '13px', cursor: 'none', transition: 'all .2s', fontFamily: 'DM Sans, sans-serif' }}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group" style={{ marginTop: '24px' }}>
                <label className="input-label">Your Instruments</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {instruments.map(inst => (
                    <button key={inst} onClick={() => toggle('instruments', inst)} style={{ padding: '9px 18px', border: `1px solid ${data.instruments.includes(inst) ? 'var(--accent)' : 'rgba(200,169,126,0.15)'}`, background: data.instruments.includes(inst) ? 'rgba(200,169,126,0.1)' : 'transparent', color: data.instruments.includes(inst) ? 'var(--accent2)' : 'var(--muted)', borderRadius: '50px', fontSize: '13px', cursor: 'none', transition: 'all .2s', fontFamily: 'DM Sans, sans-serif' }}>
                      {inst}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2 — STAGE */}
          {step === 1 && (
            <motion.div key="s1" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -20 }}>
              <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '44px', fontWeight: 300, color: 'var(--warm-white)', marginBottom: '8px', lineHeight: 1 }}>Your stage.</h1>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '36px', lineHeight: 1.7 }}>Tell the world where you're based and who you are.</p>

              <div className="input-group">
                <label className="input-label">City</label>
                <input className="input" placeholder="e.g. Mumbai, Delhi, Bengaluru..." value={data.city} onChange={e => setData(d => ({ ...d, city: e.target.value }))} autoFocus />
              </div>

              <div className="input-group">
                <label className="input-label">Your Bio</label>
                <textarea className="input" placeholder="Tell your story in your own words. Where did you start? What drives your music?" value={data.bio} onChange={e => setData(d => ({ ...d, bio: e.target.value }))} style={{ minHeight: '140px' }} />
              </div>
            </motion.div>
          )}

          {/* STEP 3 — LINKS */}
          {step === 2 && (
            <motion.div key="s2" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -20 }}>
              <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '44px', fontWeight: 300, color: 'var(--warm-white)', marginBottom: '8px', lineHeight: 1 }}>Your links.</h1>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '36px', lineHeight: 1.7 }}>Connect your platforms. You can always add more from your profile later.</p>

              <div className="input-group">
                <label className="input-label">Spotify URL</label>
                <input className="input" placeholder="https://open.spotify.com/artist/..." value={data.spotify} onChange={e => setData(d => ({ ...d, spotify: e.target.value }))} />
              </div>

              <div className="input-group">
                <label className="input-label">Instagram Handle</label>
                <input className="input" placeholder="@yourhandle" value={data.instagram} onChange={e => setData(d => ({ ...d, instagram: e.target.value }))} />
              </div>

              <div style={{ background: 'rgba(200,169,126,0.05)', border: '1px solid rgba(200,169,126,0.12)', borderRadius: '10px', padding: '14px 18px', marginTop: '8px' }}>
                <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'var(--muted)', lineHeight: 1.7 }}>
                  These appear on your public profile page as clickable links. Fans and bookers will see them.
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* NAVIGATION */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '44px' }}>
          {step > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={() => setStep(s => s - 1)}>← Back</button>
          )}
          <button
            className="btn btn-primary"
            style={{ flex: 1, textAlign: 'center' }}
            onClick={() => step < steps.length - 1 ? setStep(s => s + 1) : finish()}
          >
            {step < steps.length - 1 ? 'Continue →' : 'Launch My Profile →'}
          </button>
        </div>

        {step < steps.length - 1 && (
          <button onClick={finish} style={{ display: 'block', width: '100%', textAlign: 'center', marginTop: '16px', background: 'none', border: 'none', fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '2px', color: 'var(--muted2)', cursor: 'none', textTransform: 'uppercase' }}>
            Skip for now
          </button>
        )}

      </div>
    </div>
  )
}
