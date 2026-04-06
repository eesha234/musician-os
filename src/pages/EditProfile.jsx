import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

export default function EditProfile() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name:      user?.name      || '',
    bio:       user?.bio       || '',
    city:      user?.city      || '',
    email:     user?.email     || '',
    instagram: user?.instagram || '',
    spotify:   user?.spotify   || '',
  })

  // Albums as editable list
  const [albums, setAlbums] = useState(
    user?.albums?.length
      ? user.albums
      : [{ title: '', year: '', type: 'Single' }]
  )

  // Shows as editable list
  const [shows, setShows] = useState(
    user?.shows?.length
      ? user.shows
      : [{ date: '', city: '', venue: '', soldOut: false }]
  )

  const [saved, setSaved] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const updateAlbum = (i, k, v) => {
    const updated = [...albums]
    updated[i] = { ...updated[i], [k]: v }
    setAlbums(updated)
  }

  const updateShow = (i, k, v) => {
    const updated = [...shows]
    updated[i] = { ...updated[i], [k]: v }
    setShows(updated)
  }

  const save = () => {
    updateUser({
      ...form,
      albums: albums.filter(a => a.title.trim()),
      shows: shows.filter(s => s.city.trim()),
    })
    setSaved(true)
    setTimeout(() => { setSaved(false); navigate('/profile') }, 1000)
  }

  const albumTypes = ['Full-Length Album', 'EP', 'Single', 'Mixtape']

  return (
    <div className="page" style={{ maxWidth: '760px' }}>
      <motion.div className="page-header" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
        <div className="page-eyebrow">Settings</div>
        <h1 className="page-title">Edit Profile</h1>
        <p className="page-sub">Everything you fill here appears on your public profile.</p>
      </motion.div>

      {/* BASIC INFO */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .05 }} className="card" style={{ marginBottom: '16px' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300, marginBottom: '20px' }}>Basic Info</div>
        <div className="grid-2">
          <div className="input-group">
            <label className="input-label">Artist Name</label>
            <input className="input" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">City</label>
            <input className="input" placeholder="Mumbai, Delhi..." value={form.city} onChange={e => set('city', e.target.value)} />
          </div>
        </div>
        <div className="input-group">
          <label className="input-label">Email</label>
          <input className="input" type="email" value={form.email} onChange={e => set('email', e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Bio</label>
          <textarea className="input" style={{ minHeight: '120px' }} placeholder="Tell your story..." value={form.bio} onChange={e => set('bio', e.target.value)} />
        </div>
      </motion.div>

      {/* SOCIAL LINKS */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .1 }} className="card" style={{ marginBottom: '16px' }}>
        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300, marginBottom: '20px' }}>Social Links</div>
        <div className="input-group">
          <label className="input-label">Spotify URL</label>
          <input className="input" placeholder="https://open.spotify.com/artist/..." value={form.spotify} onChange={e => set('spotify', e.target.value)} />
        </div>
        <div className="input-group">
          <label className="input-label">Instagram</label>
          <input className="input" placeholder="@yourhandle" value={form.instagram} onChange={e => set('instagram', e.target.value)} />
        </div>
      </motion.div>

      {/* DISCOGRAPHY */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .15 }} className="card" style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300 }}>Discography</div>
          <button className="btn btn-ghost btn-sm" onClick={() => setAlbums(a => [...a, { title: '', year: '', type: 'EP' }])}>+ Add</button>
        </div>
        {albums.map((a, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 80px 140px 36px', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
            <input className="input" placeholder="Album / EP / Single title" value={a.title} onChange={e => updateAlbum(i, 'title', e.target.value)} />
            <input className="input" placeholder="Year" value={a.year} onChange={e => updateAlbum(i, 'year', e.target.value)} />
            <select className="input" value={a.type} onChange={e => updateAlbum(i, 'type', e.target.value)}>
              {albumTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <button onClick={() => setAlbums(a => a.filter((_, j) => j !== i))} style={{ background: 'none', border: '1px solid rgba(255,82,82,0.2)', color: 'var(--red)', borderRadius: '6px', cursor: 'none', fontSize: '16px', height: '44px' }}>×</button>
          </div>
        ))}
      </motion.div>

      {/* TOUR DATES */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }} className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', fontWeight: 300 }}>Tour Dates</div>
          <button className="btn btn-ghost btn-sm" onClick={() => setShows(s => [...s, { date: '', city: '', venue: '', soldOut: false }])}>+ Add Show</button>
        </div>
        {shows.map((s, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '100px 1fr 1fr auto 36px', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
            <input className="input" placeholder="Apr 18" value={s.date} onChange={e => updateShow(i, 'date', e.target.value)} />
            <input className="input" placeholder="City" value={s.city} onChange={e => updateShow(i, 'city', e.target.value)} />
            <input className="input" placeholder="Venue" value={s.venue} onChange={e => updateShow(i, 'venue', e.target.value)} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'Space Mono, monospace', fontSize: '9px', color: 'var(--muted)', whiteSpace: 'nowrap', cursor: 'none' }}>
              <input type="checkbox" checked={s.soldOut} onChange={e => updateShow(i, 'soldOut', e.target.checked)} style={{ cursor: 'none' }} />
              Sold out
            </label>
            <button onClick={() => setShows(s => s.filter((_, j) => j !== i))} style={{ background: 'none', border: '1px solid rgba(255,82,82,0.2)', color: 'var(--red)', borderRadius: '6px', cursor: 'none', fontSize: '16px', height: '44px' }}>×</button>
          </div>
        ))}
      </motion.div>

      {/* SAVE */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-primary" onClick={save} style={{ minWidth: '160px' }}>
          {saved ? '✓ Saved!' : 'Save Changes →'}
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/profile')}>Cancel</button>
      </div>
    </div>
  )
}
