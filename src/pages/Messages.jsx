import { useState } from 'react'
import { motion } from 'framer-motion'

const convos = [
  { id:1, name:'Rajan Kumar', handle:'rajan.k', avatar:'R', color:'#c8a97e', lastMsg:'Yo, sent you the beat pack. Check the stems folder', time:'2m', unread:2, online:true },
  { id:2, name:'Anika Shah', handle:'anika_s', avatar:'A', color:'#ff4fa0', lastMsg:'Can we push the session to Friday?', time:'1h', unread:0, online:true },
  { id:3, name:'Blue Note Club', handle:'bluenote', avatar:'B', color:'#60a5fa', lastMsg:'Confirmed for Apr 12. Soundcheck at 7 PM.', time:'3h', unread:0, online:false },
  { id:4, name:'Vikram Patel', handle:'vikram_p', avatar:'V', color:'#22d3a0', lastMsg:'Top Floor mix is ready for review', time:'1d', unread:1, online:false },
]

const initMsgs = {
  1: [
    { id:1, text:'Hey! Loved the EP idea. Let me share some reference tracks', mine:false, time:'Yesterday 9:41 PM' },
    { id:2, text:'Yes please! I was thinking something cinematic, like Bon Iver meets Kanye', mine:true, time:'Yesterday 9:44 PM' },
    { id:3, text:'Exactly the vibe I had in mind. Check this out', mine:false, time:'Yesterday 9:45 PM' },
    { id:4, text:'Yo, sent you the beat pack. Check the stems folder', mine:false, time:'Just now' },
  ],
  2: [
    { id:1, text:'Hey Nova! The feature verse is sounding amazing', mine:false, time:'2h ago' },
    { id:2, text:'Thank you!! Can we record the harmonies this week?', mine:true, time:'1h ago' },
    { id:3, text:'Can we push the session to Friday?', mine:false, time:'1h ago' },
  ],
}

export default function Messages() {
  const [active, setActive] = useState(convos[0])
  const [msgs, setMsgs] = useState(initMsgs)
  const [input, setInput] = useState('')

  const send = () => {
    if (!input.trim()) return
    const newMsg = { id: Date.now(), text: input, mine: true, time: 'Just now' }
    setMsgs(m => ({ ...m, [active.id]: [...(m[active.id] || []), newMsg] }))
    setInput('')
  }

  const activeMsgs = msgs[active.id] || []

  return (
    <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', height:'calc(100vh - 0px)' }}>
      {/* SIDEBAR */}
      <div style={{ borderRight:'1px solid rgba(200,169,126,0.08)', overflow:'auto' }}>
        <div style={{ padding:'28px 24px 16px' }}>
          <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'24px', fontWeight:300 }}>Messages</div>
        </div>
        {convos.map(c => (
          <div key={c.id} onClick={() => setActive(c)} style={{ padding:'16px 20px', display:'flex', gap:'12px', alignItems:'center', background: active.id === c.id ? 'rgba(200,169,126,0.06)' : 'transparent', borderLeft:`2px solid ${active.id === c.id ? 'var(--accent)' : 'transparent'}`, cursor:'none', transition:'all .2s' }}>
            <div style={{ position:'relative', flexShrink:0 }}>
              <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:`${c.color}20`, border:`1px solid ${c.color}40`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Cormorant Garamond, serif', fontSize:'18px', color:c.color }}>{c.avatar}</div>
              {c.online && <div style={{ position:'absolute', bottom:0, right:0, width:'10px', height:'10px', borderRadius:'50%', background:'var(--green)', border:'2px solid var(--charcoal)' }} />}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div style={{ fontWeight:500, fontSize:'13px' }}>{c.name}</div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)' }}>{c.time}</div>
              </div>
              <div style={{ fontSize:'12px', color:'var(--muted)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', marginTop:'3px' }}>{c.lastMsg}</div>
            </div>
            {c.unread > 0 && <div style={{ width:'18px', height:'18px', borderRadius:'50%', background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--obsidian)', flexShrink:0, fontWeight:700 }}>{c.unread}</div>}
          </div>
        ))}
      </div>

      {/* CHAT */}
      <div style={{ display:'flex', flexDirection:'column', height:'100vh' }}>
        {/* HEADER */}
        <div style={{ padding:'20px 28px', borderBottom:'1px solid rgba(200,169,126,0.08)', display:'flex', alignItems:'center', gap:'14px', flexShrink:0 }}>
          <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:`${active.color}20`, border:`1px solid ${active.color}40`, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Cormorant Garamond, serif', fontSize:'16px', color:active.color }}>{active.avatar}</div>
          <div>
            <div style={{ fontWeight:500, fontSize:'14px' }}>{active.name}</div>
            <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color: active.online ? 'var(--green)' : 'var(--muted)' }}>{active.online ? '● Online' : '○ Offline'}</div>
          </div>
        </div>

        {/* MESSAGES */}
        <div style={{ flex:1, overflow:'auto', padding:'24px 28px', display:'flex', flexDirection:'column', gap:'12px' }}>
          {activeMsgs.map(msg => (
            <motion.div key={msg.id} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} style={{ display:'flex', justifyContent: msg.mine ? 'flex-end' : 'flex-start' }}>
              <div>
                <div className={`msg-bubble ${msg.mine ? 'mine' : 'theirs'}`}>{msg.text}</div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', color:'var(--muted)', marginTop:'4px', textAlign: msg.mine ? 'right' : 'left' }}>{msg.time}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* INPUT */}
        <div style={{ padding:'16px 28px', borderTop:'1px solid rgba(200,169,126,0.08)', display:'flex', gap:'12px', flexShrink:0 }}>
          <input className="input" placeholder={`Message ${active.name}...`} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} style={{ flex:1 }} />
          <button className="btn btn-primary btn-sm" onClick={send}>Send</button>
        </div>
      </div>
    </div>
  )
}
