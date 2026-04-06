import { useState } from 'react'
import { motion } from 'framer-motion'
import artist from '../data/artist'

const reelIdeas = {
  'Between Silence & Sound': [
    { type:'Reel', platform:'Instagram', time:'Today 7 PM', idea:'15-sec hook preview — dark atmospheric visuals, no face needed. Let the beat breathe.' },
    { type:'Story', platform:'Instagram', time:'Tomorrow 6 PM', idea:'Blurred waveform + text: "Dropping something Friday. You\'re not ready." Builds curiosity.' },
    { type:'Post', platform:'Instagram', time:'Fri 5 PM', idea:'Lyrics reveal — one line at a time in a cinematic font. Aesthetic dark background.' },
    { type:'Reel', platform:'YouTube Shorts', time:'Sat 8 PM', idea:'Full song drop clip — 30 seconds of the most emotional part. No talking.' },
  ],
  'Nocturne Studies': [
    { type:'Reel', platform:'Instagram', time:'Today 7 PM', idea:'Late-night studio session clip — dimly lit, sipping tea, playing piano. Raw and intimate.' },
    { type:'Story', platform:'Instagram', time:'Tomorrow noon', idea:'Poll: "Which track from Nocturne Studies hits hardest?" — drives engagement.' },
  ],
}

const schedule = [
  { day:'FRI', content:'Hook preview reel — 15 sec', platform:'Reels', time:'7:00 PM', done:false },
  { day:'SAT', content:'Behind the scenes clip', platform:'Stories', time:'6:30 PM', done:false },
  { day:'SUN', content:'Lyrics reveal post', platform:'Feed', time:'5:00 PM', done:false },
  { day:'MON', content:'Full song drop', platform:'Reels', time:'8:00 PM', done:false },
  { day:'WED', content:'Fan reaction compilation', platform:'Stories', time:'7:00 PM', done:false },
]

export default function ContentEngine() {
  const [song, setSong] = useState(artist.albums[0].title)
  const ideas = reelIdeas[song] || reelIdeas['Between Silence & Sound']

  return (
    <div className="page">
      <motion.div className="page-header" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
        <div className="page-eyebrow">Growth</div>
        <h1 className="page-title">Content Engine</h1>
        <p className="page-sub">Pick a song. Get your entire content plan instantly.</p>
      </motion.div>

      {/* SONG PICKER */}
      <div className="card" style={{ marginBottom:'28px', background:'linear-gradient(135deg, rgba(200,169,126,0.06), rgba(200,169,126,0.02))' }}>
        <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'20px', fontWeight:300, marginBottom:'16px' }}>Which song are you promoting?</div>
        <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
          {artist.albums.map(a => (
            <button key={a.id} onClick={() => setSong(a.title)} style={{ padding:'10px 20px', border:`1px solid ${song === a.title ? 'var(--accent)' : 'rgba(200,169,126,0.15)'}`, background: song === a.title ? 'rgba(200,169,126,0.1)' : 'transparent', color: song === a.title ? 'var(--accent2)' : 'var(--muted)', borderRadius:'50px', fontSize:'13px', cursor:'none', transition:'all .2s', fontFamily:'DM Sans, sans-serif' }}>
              {a.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {/* REEL IDEAS */}
        <div>
          <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase', color:'var(--muted)', marginBottom:'16px' }}>Reel &amp; Post Ideas</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {ideas.map((idea, i) => (
              <motion.div key={i} initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.08 }} className="card">
                <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
                  <span className="tag tag-gold" style={{ fontSize:'10px' }}>{idea.type}</span>
                  <span style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)' }}>{idea.platform}</span>
                  <span style={{ marginLeft:'auto', fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--accent)', background:'rgba(200,169,126,0.08)', padding:'3px 8px', borderRadius:'4px' }}>{idea.time}</span>
                </div>
                <p style={{ fontSize:'13px', lineHeight:1.7, color:'var(--muted)' }}>{idea.idea}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SCHEDULE */}
        <div>
          <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase', color:'var(--muted)', marginBottom:'16px' }}>7-Day Posting Schedule</div>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            {schedule.map((s, i) => (
              <motion.div key={i} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.08 }} style={{ display:'flex', alignItems:'center', gap:'16px', padding:'14px 16px', background:'var(--surface)', border:'1px solid rgba(200,169,126,0.06)', borderRadius:'10px' }}>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--accent)', minWidth:'32px' }}>{s.day}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:'13px', marginBottom:'3px' }}>{s.content}</div>
                  <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)' }}>{s.time}</div>
                </div>
                <span style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)', padding:'3px 10px', border:'1px solid rgba(200,169,126,0.1)', borderRadius:'4px' }}>{s.platform}</span>
              </motion.div>
            ))}
          </div>

          <div className="card" style={{ marginTop:'16px', background:'linear-gradient(135deg, rgba(200,169,126,0.06), rgba(200,169,126,0.02))' }}>
            <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', letterSpacing:'2px', color:'var(--accent)', textTransform:'uppercase', marginBottom:'8px' }}>💡 Pro Tip</div>
            <p style={{ fontSize:'13px', lineHeight:1.7, color:'var(--muted)' }}>Hook previews get 5× more reach than full song drops. Always post the hook first — then drop the full song 48 hours later.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
