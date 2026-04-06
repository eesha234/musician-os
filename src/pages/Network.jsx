import { useState } from 'react'
import { motion } from 'framer-motion'

const musicians = [
  { id:1, name:'Rajan Kumar', handle:'rajan.k', role:'Producer', city:'Mumbai', genre:'Hip-Hop / Trap', online:true, mutual:3, avatar:'R', color:'#c8a97e' },
  { id:2, name:'Anika Shah', handle:'anika_s', role:'Vocalist', city:'Delhi', genre:'Indie / Folk', online:true, mutual:1, avatar:'A', color:'#ff4fa0' },
  { id:3, name:'Tom Mercer', handle:'tom.m', role:'Drummer', city:'Bengaluru', genre:'Jazz / Fusion', online:false, mutual:2, avatar:'T', color:'#60a5fa' },
  { id:4, name:'Vikram Patel', handle:'vikram_p', role:'Mixing Engineer', city:'Pune', genre:'All Genres', online:false, mutual:0, avatar:'V', color:'#22d3a0' },
  { id:5, name:'Priya Nair', handle:'priya.n', role:'Singer-Songwriter', city:'Mumbai', genre:'Pop / R&B', online:true, mutual:5, avatar:'P', color:'#a78bfa' },
  { id:6, name:'Zara Khan', handle:'zara.k', role:'Sitar Player', city:'Kolkata', genre:'Classical / Fusion', online:false, mutual:1, avatar:'Z', color:'#f5c842' },
]

export default function Network() {
  const [connected, setConnected] = useState([1])
  const [search, setSearch] = useState('')

  const filtered = musicians.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase()) ||
    m.city.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <motion.div className="page-header" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
        <div className="page-eyebrow">Connect</div>
        <h1 className="page-title">Network</h1>
        <p className="page-sub">Find musicians, producers, and engineers to collaborate with.</p>
      </motion.div>

      {/* SEARCH */}
      <div style={{ marginBottom:'28px' }}>
        <input className="input" placeholder="Search by name, role, or city..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth:'400px' }} />
      </div>

      {/* MY CONNECTIONS */}
      <div style={{ marginBottom:'8px', fontFamily:'Space Mono, monospace', fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase', color:'var(--muted)' }}>My Connections — {connected.length}</div>
      <div className="divider" style={{ marginTop:'8px' }} />

      {/* GRID */}
      <div className="grid-3" style={{ marginTop:'24px' }}>
        {filtered.map((m, i) => (
          <motion.div key={m.id} className="card" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.5, delay:i*0.06 }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:'14px', marginBottom:'16px' }}>
              <div style={{ width:'48px', height:'48px', borderRadius:'50%', background:`${m.color}20`, border:`1px solid ${m.color}40`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Cormorant Garamond, serif', fontSize:'22px', fontWeight:300, color:m.color, flexShrink:0 }}>
                {m.avatar}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                  <div style={{ fontWeight:500, fontSize:'15px' }}>{m.name}</div>
                  <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:m.online ? 'var(--green)' : 'var(--muted2)', flexShrink:0 }} />
                </div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', marginTop:'2px' }}>@{m.handle}</div>
              </div>
            </div>
            <div style={{ marginBottom:'12px' }}>
              <div style={{ fontSize:'13px', color:'var(--accent2)', marginBottom:'4px' }}>{m.role}</div>
              <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)' }}>{m.city} · {m.genre}</div>
              {m.mutual > 0 && <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted2)', marginTop:'6px' }}>{m.mutual} mutual connections</div>}
            </div>
            <div style={{ display:'flex', gap:'8px' }}>
              <button
                className={`btn btn-sm ${connected.includes(m.id) ? 'btn-ghost' : 'btn-primary'}`}
                style={{ flex:1, textAlign:'center' }}
                onClick={() => setConnected(c => c.includes(m.id) ? c.filter(x => x !== m.id) : [...c, m.id])}
              >
                {connected.includes(m.id) ? '✓ Connected' : '+ Connect'}
              </button>
              <button className="btn btn-ghost btn-sm">Message</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
