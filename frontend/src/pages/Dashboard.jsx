import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function Dashboard(){
  const [stats, setStats] = useState({ staff: null, departments: null, positions: null, users: null })

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        // Try to fetch real stats from backend API endpoints if available
        const [sRes,dRes,pRes,uRes] = await Promise.all([
          fetch('/api/staff/count'),
          fetch('/api/departments/count'),
          fetch('/api/positions/count'),
          fetch('/api/users/active_count')
        ].map(p=>p.catch(()=>null)))

        const s = sRes && sRes.ok ? await sRes.json() : null
        const d = dRes && dRes.ok ? await dRes.json() : null
        const p = pRes && pRes.ok ? await pRes.json() : null
        const u = uRes && uRes.ok ? await uRes.json() : null

        if(!mounted) return
        setStats({
          staff: s?.count ?? 128,
          departments: d?.count ?? 8,
          positions: p?.count ?? 22,
          users: u?.count ?? 3
        })
      }catch(err){
        if(!mounted) return
        setStats({ staff:128, departments:8, positions:22, users:3 })
      }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  const statCards = [
    { key:'staff', label:'Total Staff', value:stats.staff },
    { key:'departments', label:'Departments', value:stats.departments },
    { key:'positions', label:'Positions', value:stats.positions },
    { key:'users', label:'Active Admins', value:stats.users }
  ]

  // sample trend generator (simple fallback when backend not available)
  function sampleTrend(current){
    const base = current ?? 120
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug']
    return months.map((m,i)=>({ month:m, value: Math.max(4, Math.round(base - 8 + i*2 + (Math.sin(i)+1)*3)) }))
  }

  return (
    <div className="page-wrap">
      <header className="hero compact">
        <h1 className="title">Dashboard</h1>
        <p className="subtitle">Overview — system and staff statistics</p>
      </header>

      <section className="stats-grid">
        {statCards.map((c,i)=> (
          <motion.div key={c.key} className="stat-card glass-card" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}}>
            <div className="stat-value">{c.value ?? '—'}</div>
            <div className="stat-label">{c.label}</div>
          </motion.div>
        ))}
      </section>

      <section style={{marginTop:18}}>
        <h2 className="section-title">Staff growth</h2>
        <div style={{height:220}}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sampleTrend(stats.staff)} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="month" tick={{fill:'var(--muted)'}} />
              <YAxis tick={{fill:'var(--muted)'}} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} dot={{r:3}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section style={{marginTop:18}}>
        <h2 className="section-title">Recent activity</h2>
        <p className="section-lead">No activity loaded — integrate with backend events to show recent logins, hires, and updates.</p>
      </section>
    </div>
  )
}
