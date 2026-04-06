import { motion } from 'framer-motion'

const Bar = ({ label, pct, color, val }) => (
  <div style={{ display:'flex', alignItems:'center', gap:'12px', padding:'10px 0', borderBottom:'1px solid rgba(200,169,126,0.06)' }}>
    <div style={{ fontSize:'13px', width:'150px', flexShrink:0 }}>{label}</div>
    <div style={{ flex:1, height:'8px', background:'var(--surface2)', borderRadius:'4px', overflow:'hidden' }}>
      <motion.div initial={{ width:0 }} animate={{ width:`${pct}%` }} transition={{ duration:1, ease:[0.16,1,0.3,1] }} style={{ height:'100%', background:color, borderRadius:'4px' }} />
    </div>
    <div style={{ fontFamily:'Space Mono, monospace', fontSize:'11px', color:'var(--muted)', width:'40px', textAlign:'right', flexShrink:0 }}>{val}</div>
  </div>
)

export default function Insights() {
  return (
    <div className="page">
      <motion.div className="page-header" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
        <div className="page-eyebrow">Analytics</div>
        <h1 className="page-title">Insights</h1>
        <p className="page-sub">Your data helping you make smarter decisions.</p>
      </motion.div>

      <div className="grid-3" style={{ marginBottom:'32px' }}>
        {[
          { label:'Avg Finish Time', num:'18 days', change:'↓ 4 days faster', color:'var(--accent2)' },
          { label:'Best Gig Type', num:'Corporate', change:'Avg ₹15,000/show', color:'var(--green)' },
          { label:'Top Content Day', num:'Friday', change:'3× avg engagement', color:'var(--blue)' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'32px', fontWeight:300, color:s.color, lineHeight:1, marginBottom:'6px' }}>{s.num}</div>
            <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)' }}>{s.change}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom:'24px' }}>
        <div className="card">
          <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'20px', fontWeight:300, marginBottom:'20px' }}>Songs — Finish Speed</div>
          <Bar label="Top Floor" pct={90} color="var(--green)" val="11d" />
          <Bar label="She Don't Know" pct={60} color="#ff4fa0" val="18d" />
          <Bar label="Midnight Rain" pct={40} color="var(--accent)" val="24d+" />
          <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--accent)', marginTop:'16px', background:'rgba(200,169,126,0.06)', padding:'10px 14px', borderRadius:'8px' }}>
            💡 You finish songs faster with the 15-min focus timer. Try it for Midnight Rain.
          </div>
        </div>

        <div className="card">
          <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'20px', fontWeight:300, marginBottom:'20px' }}>Revenue — By Gig Type</div>
          <Bar label="Corporate" pct={95} color="var(--green)" val="₹15k" />
          <Bar label="Wedding" pct={75} color="var(--blue)" val="₹12k" />
          <Bar label="Live Venue" pct={50} color="var(--accent)" val="₹8k" />
          <Bar label="Open Mic" pct={22} color="var(--muted2)" val="₹3k" />
        </div>
      </div>

      <div className="card">
        <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'20px', fontWeight:300, marginBottom:'20px' }}>Content Performance — Last 30 Days</div>
        <div className="grid-2">
          <div>
            <Bar label="Hook Preview Reel" pct={95} color="#ff4fa0" val="48K" />
            <Bar label="Lyrics Post" pct={65} color="var(--accent2)" val="22K" />
            <Bar label="BTS Stories" pct={44} color="var(--blue)" val="14K" />
            <Bar label="Full Song Drop" pct={28} color="var(--green)" val="9K" />
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {[
              { label:'Profile Views', num:'2,840', change:'↑ 18% this month' },
              { label:'New Followers', num:'284', change:'↑ 12% this month' },
              { label:'Link Clicks', num:'142', change:'Spotify + BookMyShow' },
            ].map(s => (
              <div key={s.label} className="card-sm">
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)', letterSpacing:'2px', textTransform:'uppercase', marginBottom:'6px' }}>{s.label}</div>
                <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'28px', fontWeight:300, color:'var(--accent)', lineHeight:1 }}>{s.num}</div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--green)', marginTop:'4px' }}>{s.change}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
