import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const albumColors = ['#c8a97e','#8fa8b8','#c49a6c','#b8c4a0']

export default function ProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('about')
  const [hoveredAlbum, setHoveredAlbum] = useState(null)

  const tags = [...(user?.genre || []), ...(user?.instruments || [])]
  const albums = user?.albums || []
  const shows = user?.shows || []
  const socials = [
    user?.spotify    && { label: 'Spotify',    url: user.spotify },
    user?.instagram  && { label: 'Instagram',  url: user.instagram.startsWith('http') ? user.instagram : `https://instagram.com/${user.instagram.replace('@','')}` },
  ].filter(Boolean)

  const isEmpty = (arr) => !arr || arr.length === 0

  return (
    <div>
      {/* HERO */}
      <div className="profile-hero">
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 60% 30%, rgba(200,169,126,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: '5%', top: '5%', fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(120px, 20vw, 240px)', fontWeight: 300, color: 'rgba(200,169,126,0.04)', pointerEvents: 'none', lineHeight: 1, userSelect: 'none' }}>
          {user?.name?.charAt(0) || '?'}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
          <div className="profile-avatar">{user?.avatar || '?'}</div>

          <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '4px', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--accent)', display: 'inline-block' }} />
            @{user?.handle || 'artist'}{user?.city ? ` · ${user.city}` : ''}
          </div>

          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(48px, 7vw, 88px)', fontWeight: 300, lineHeight: 0.92, letterSpacing: '-0.02em', color: 'var(--warm-white)', marginBottom: '20px' }}>
            {user?.name || 'Your Name'}
          </h1>

          {tags.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
              {tags.slice(0, 6).map(t => <span key={t} className="tag tag-gold">{t}</span>)}
            </div>
          )}

          {user?.bio ? (
            <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--muted)', maxWidth: '480px' }}>{user.bio}</p>
          ) : (
            <p style={{ fontSize: '14px', lineHeight: 1.8, color: 'var(--muted2)', maxWidth: '480px', fontStyle: 'italic' }}>
              No bio yet — add yours from Edit Profile.
            </p>
          )}

          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/profile/edit')}>Edit Profile</button>
            <button className="btn btn-ghost btn-sm">Share Public Link</button>
          </div>
        </motion.div>
      </div>

      {/* TABS */}
      <div style={{ padding: '0 64px' }}>
        <div className="tabs">
          {['about', 'discography', 'tour dates'].map(t => (
            <button key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {/* ABOUT */}
        {tab === 'about' && (
          <div style={{ maxWidth: '640px', paddingBottom: '48px' }}>
            {user?.bio ? (
              <p style={{ fontSize: '16px', lineHeight: 1.9, color: 'var(--warm-white)', fontWeight: 300, marginBottom: '32px' }}>{user.bio}</p>
            ) : (
              <div style={{ background: 'rgba(200,169,126,0.04)', border: '1px dashed rgba(200,169,126,0.15)', borderRadius: '12px', padding: '32px', textAlign: 'center', marginBottom: '32px' }}>
                <p style={{ color: 'var(--muted2)', fontSize: '14px', marginBottom: '16px' }}>You haven't written your story yet.</p>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/profile/edit')}>Add Bio →</button>
              </div>
            )}

            {socials.length > 0 && (
              <>
                <div className="divider" />
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                  {socials.map(s => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--muted)', textDecoration: 'none', transition: 'color .2s' }} onMouseEnter={e => e.target.style.color = 'var(--accent)'} onMouseLeave={e => e.target.style.color = 'var(--muted)'}>
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* DISCOGRAPHY */}
        {tab === 'discography' && (
          <div style={{ paddingBottom: '48px' }}>
            {isEmpty(albums) ? (
              <div style={{ background: 'rgba(200,169,126,0.04)', border: '1px dashed rgba(200,169,126,0.15)', borderRadius: '12px', padding: '48px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', color: 'rgba(200,169,126,0.2)', marginBottom: '16px' }}>♩</div>
                <p style={{ color: 'var(--muted2)', fontSize: '14px', marginBottom: '20px' }}>No albums or EPs added yet.</p>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/profile/edit')}>Add Your Music →</button>
              </div>
            ) : (
              <div className="h-scroll" style={{ paddingBottom: '32px' }}>
                {albums.map((album, i) => {
                  const color = albumColors[i % albumColors.length]
                  const hov = hoveredAlbum === i
                  return (
                    <div key={i} style={{ flexShrink: 0, width: hov ? '320px' : '240px', height: '320px', background: `linear-gradient(135deg, #111 0%, ${color}12 100%)`, border: `1px solid ${hov ? color + '40' : 'rgba(255,255,255,0.05)'}`, position: 'relative', overflow: 'hidden', cursor: 'none', transition: 'width .6s cubic-bezier(0.16,1,0.3,1), border-color .4s' }} onMouseEnter={() => setHoveredAlbum(i)} onMouseLeave={() => setHoveredAlbum(null)}>
                      <motion.div animate={{ rotate: hov ? 360 : 0 }} transition={{ duration: 8, repeat: hov ? Infinity : 0, ease: 'linear' }} style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', width: '100px', height: '100px', borderRadius: '50%', border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: color, opacity: 0.35 }} />
                      </motion.div>
                      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(to top, rgba(13,13,14,0.98) 0%, transparent 100%)' }}>
                        <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '2px', color, textTransform: 'uppercase', marginBottom: '6px', opacity: 0.8 }}>{album.year} · {album.type}</div>
                        <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 300, color: 'var(--warm-white)' }}>{album.title}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* TOUR DATES */}
        {tab === 'tour dates' && (
          <div style={{ paddingBottom: '48px' }}>
            {isEmpty(shows) ? (
              <div style={{ background: 'rgba(200,169,126,0.04)', border: '1px dashed rgba(200,169,126,0.15)', borderRadius: '12px', padding: '48px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', color: 'rgba(200,169,126,0.2)', marginBottom: '16px' }}>◈</div>
                <p style={{ color: 'var(--muted2)', fontSize: '14px', marginBottom: '20px' }}>No shows added yet.</p>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/gigs')}>Browse Gigs →</button>
              </div>
            ) : (
              shows.map((show, i) => (
                <div key={i} className="show-row">
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'var(--muted)', minWidth: '24px' }}>{String(i+1).padStart(2,'0')}</span>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 300, color: 'var(--muted)', minWidth: '72px' }}>{show.date}</span>
                  <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(20px, 2.5vw, 32px)', fontWeight: 300, flex: 1 }}>{show.city}</span>
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', color: 'var(--muted)' }}>{show.venue}</span>
                  {show.soldOut ? <span className="tag tag-muted" style={{ textDecoration: 'line-through' }}>Sold Out</span> : <span className="tag tag-green">On Sale</span>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
