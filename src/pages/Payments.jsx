import { useState } from 'react'
import { motion } from 'framer-motion'

const invoices = [
  { id:'INV-008', client:'DJ Rahul', gig:'Private Event', amount:'₹12,000', due:'Apr 1', status:'overdue', daysAgo:12 },
  { id:'INV-007', client:'Blue Note Club', gig:'Jazz Night', amount:'₹8,000', due:'Mar 10', status:'paid', daysAgo:null },
  { id:'INV-006', client:'Hilton Hotels', gig:'Corporate Event', amount:'₹18,000', due:'Apr 25', status:'pending', daysAgo:null },
  { id:'INV-005', client:'Suraj Mehta', gig:'Wedding', amount:'₹22,000', due:'Mar 25', status:'paid', daysAgo:null },
]

const statusStyle = {
  overdue: { bg:'rgba(255,82,82,0.1)', color:'var(--red)', label:'Overdue' },
  paid: { bg:'rgba(34,211,160,0.1)', color:'var(--green)', label:'Paid' },
  pending: { bg:'rgba(200,169,126,0.1)', color:'var(--accent)', label:'Pending' },
}

export default function Payments() {
  const [showNew, setShowNew] = useState(false)

  return (
    <div className="page">
      <motion.div className="page-header" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
        <div className="page-eyebrow">Money</div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
          <h1 className="page-title">Payments</h1>
          <button className="btn btn-primary btn-sm" onClick={() => setShowNew(!showNew)}>+ New Invoice</button>
        </div>
      </motion.div>

      {/* STATS */}
      <div className="grid-4" style={{ marginBottom:'32px' }}>
        {[
          { label:'Earned This Month', num:'₹38,400', color:'var(--green)', change:'↑ 22%' },
          { label:'Pending', num:'₹18,000', color:'var(--accent)', change:'1 invoice out' },
          { label:'Overdue', num:'₹12,000', color:'var(--red)', change:'⚠ 12 days late' },
          { label:'This Year', num:'₹2.1L', color:'var(--warm-white)', change:'4 months in' },
        ].map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-num" style={{ color:s.color, fontSize:'28px' }}>{s.num}</div>
            <div className="stat-change" style={{ color:s.color === 'var(--warm-white)' ? 'var(--muted)' : s.color }}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* OVERDUE ALERT */}
      <div style={{ background:'rgba(255,82,82,0.06)', border:'1px solid rgba(255,82,82,0.2)', borderRadius:'12px', padding:'16px 20px', display:'flex', alignItems:'center', gap:'16px', marginBottom:'28px' }}>
        <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'var(--red)', flexShrink:0 }} />
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:500, fontSize:'14px' }}>₹12,000 overdue from DJ Rahul — 12 days late</div>
          <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', marginTop:'3px' }}>Invoice #INV-008 · Due Apr 1</div>
        </div>
        <button className="btn btn-danger btn-sm">Send Reminder</button>
      </div>

      {/* NEW INVOICE FORM */}
      {showNew && (
        <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="card" style={{ marginBottom:'28px' }}>
          <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'22px', fontWeight:300, marginBottom:'20px' }}>Create Invoice</div>
          <div className="grid-2">
            <div className="input-group"><label className="input-label">Client Name</label><input className="input" placeholder="e.g. Blue Note Club" /></div>
            <div className="input-group"><label className="input-label">Gig / Service</label><input className="input" placeholder="e.g. Jazz Night Performance" /></div>
            <div className="input-group"><label className="input-label">Amount</label><input className="input" placeholder="₹8,000" /></div>
            <div className="input-group"><label className="input-label">Due Date</label><input className="input" type="date" style={{ colorScheme:'dark' }} /></div>
          </div>
          <div style={{ display:'flex', gap:'12px' }}>
            <button className="btn btn-primary btn-sm">Send Invoice</button>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowNew(false)}>Cancel</button>
          </div>
        </motion.div>
      )}

      {/* INVOICES */}
      <div style={{ fontFamily:'Space Mono, monospace', fontSize:'9px', letterSpacing:'3px', textTransform:'uppercase', color:'var(--muted)', marginBottom:'16px' }}>All Invoices</div>
      <div style={{ display:'flex', flexDirection:'column', gap:'2px' }}>
        {invoices.map((inv, i) => {
          const st = statusStyle[inv.status]
          return (
            <motion.div key={inv.id} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.07 }} style={{ display:'flex', alignItems:'center', gap:'20px', padding:'18px 16px', background:'var(--surface)', border:'1px solid rgba(200,169,126,0.06)', borderRadius:'10px' }}>
              <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', minWidth:'80px' }}>{inv.id}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:'14px' }}>{inv.client}</div>
                <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', marginTop:'2px' }}>{inv.gig}</div>
              </div>
              <div style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'24px', fontWeight:300, color:'var(--accent)' }}>{inv.amount}</div>
              <div style={{ fontFamily:'Space Mono, monospace', fontSize:'10px', color:'var(--muted)', minWidth:'72px', textAlign:'center' }}>Due {inv.due}</div>
              <span style={{ background:st.bg, color:st.color, padding:'4px 12px', borderRadius:'50px', fontSize:'11px', fontWeight:500, minWidth:'72px', textAlign:'center' }}>{st.label}</span>
              {inv.status === 'overdue' && <button className="btn btn-ghost btn-sm" style={{ color:'var(--red)', borderColor:'rgba(255,82,82,0.3)' }}>Remind</button>}
              {inv.status === 'pending' && <button className="btn btn-ghost btn-sm">Mark Paid</button>}
              {inv.status === 'paid' && <button className="btn btn-ghost btn-sm" style={{ opacity:.5 }}>Receipt</button>}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
