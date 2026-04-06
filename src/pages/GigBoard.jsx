import { useState } from 'react'
import { motion } from 'framer-motion'

const allGigs = [
  { id:1, title:'Session Vocalist Needed', venue:'Studio 7', city:'Mumbai', pay:'₹5,000', date:'Apr 20', genre:'Pop', type:'Session', status:'open' },
  { id:2, title:'Jazz Night Performer', venue:'Blue Frog', city:'Mumbai', pay:'₹8,000', date:'Apr 25', genre:'Jazz', type:'Live', status:'open' },
  { id:3, title:'Wedding Band — 3 Hours', venue:'Taj Hotel', city:'Delhi', pay:'₹25,000', date:'May 2', genre:'Various', type:'Wedding', status:'open' },
  { id:4, title:'Corporate Event Musician', venue:'Hilton BKC', city:'Mumbai', pay:'₹18,000', date:'May 7', genre:'Ambient', type:'Corporate', status:'open' },
  { id:5, title:'Open Mic Headliner', venue:'The Humming Tree', city:'Bengaluru', pay:'₹4,000', date:'May 10', genre:'Indie', type:'Live', status:'open' },
  { id:6, title:'Music Producer for EP', venue:'Remote', city:'Remote', pay:'₹40,000', date:'Ongoing', genre:'Hip-Hop', type:'Studio', status:'open' },
  { id:7, title:'Guitar Session Player', venue:'Red Bus Studio', city:'Chennai', pay:'₹6,000', date:'May 15', genre:'Rock', type:'Session', status:'open' },
  { id:8, title:'Live DJ — Rooftop Party', venue:'Monkey Bar', city:'Delhi', pay:'₹12,000', date:'May 18', genre:'Electronic', type:'Live', status:'open' },
]

const types = ['All', 'Live', 'Session', 'Wedding', 'Corporate', 'Studio']

export default function GigBoard() {
  const [filter, setFilter] = useState('All')
  const [showAdd, setShowAdd] = useState(false)
  const [applied, setApplied] = useState([])

  const gigs = filter === 'All' ? allGigs : allGigs.filter(g => g.type === filter)

  return (
    <div className="page">
      <motion.div className="page-header" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
        <div className="page-eyebrow">Find Work</div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
          <h1 className="page-title">Gig Board</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd(!showAdd)}>+ Post a Gig</button>
        </div>
        <p className="page-sub">{gigs.length} opportunities available right now</p>
      </motion.div>

      {/* POST GIG FORM */}
      {showAdd && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="card" style={{ marginBottom:'28px' }}>
          <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'22px', fontWeight:300, marginBottom:'20px' }}>Post a Gig</div>
          <div className="grid-2">
            <div className="input-group"><label className="input-label">Title</label><input className="input" placeholder="e.g. Jazz Vocalist for Saturday Night" /></div>
            <div className="input-group"><label className="input-label">Pay</label><input className="input" placeholder="e.g. ₹8,000" /></div>
            <div className="input-group"><label className="input-label">Venue / Location</label><input className="input" placeholder="Venue name or Remote" /></div>
            <div className="input-group"><label className="input-label">Date</label><input className="input" type="date" style={{ colorScheme:'dark' }} /></div>
          </div>
          <div className="input-group"><label className="input-label">Details</label><textarea className="input" placeholder="Describe what you're looking for..." /></div>
          <div style={{ display:'flex', gap:'12px' }}>
            <button className="btn btn-primary btn-sm">Post Gig</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
          </div>
        </motion.div>
      )}

      {/* FILTERS */}
      <div style={{ display:'flex', gap:'8px', marginBottom:'28px', flexWrap:'wrap' }}>
        {types.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ padding:'8px 18px', border:`1px solid ${filter===t ? 'var(--accent)' : 'rgba(200,169,126,0.15)'}`, background: filter===t ? 'rgba(200,169,126,0.1)' : 'transparent', color: filter===t ? 'var(--accent2)' : 'var(--muted)', borderRadius:'50px', fontSize:'12px', cursor:'none', transition:'all .2s', fontFamily:'DM Sans, sans-serif' }}>
            {t}
          </button>
        ))}
      </div>

      {/* GIG LIST */}
      <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
        {gigs.map((g, i) => (
          <motion.div key={g.id} className="gig-card" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:.5, delay:i*0.05 }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:'16px' }}>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px' }}>
                  <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'20px', fontWeight:300 }}>{g.title}</div>
                  <span className="tag tag-gold" style={{ fontSize:'10px' }}>{g.type}</span>
                </div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', letterSpacing:'1px' }}>
                  {g.venue} · {g.city} · {g.date} · {g.genre}
                </div>
              </div>
              <div style={{ textAlign:'right', flexShrink:0 }}>
                <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'24px', fontWeight:300, color:'var(--accent)', lineHeight:1 }}>{g.pay}</div>
                <button
                  className={`btn btn-sm ${applied.includes(g.id) ? 'btn-ghost' : 'btn-primary'}`}
                  style={{ marginTop:'10px' }}
                  onClick={() => setApplied(a => a.includes(g.id) ? a : [...a, g.id])}
                >
                  {applied.includes(g.id) ? '✓ Applied' : 'Apply'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
