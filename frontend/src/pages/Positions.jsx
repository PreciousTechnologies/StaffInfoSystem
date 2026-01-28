import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const samplePositions = [
  { id: 1, title: 'Software Engineer', description: 'Full stack engineer (React, Django)', department: 'Engineering' },
  { id: 2, title: 'Product Manager', description: 'Lead product efforts and roadmap', department: 'Product' },
  { id: 3, title: 'QA Engineer', description: 'Automated and manual testing', department: 'Engineering' },
  { id: 4, title: 'UX Designer', description: 'Design user flows and prototypes', department: 'Design' },
  { id: 5, title: 'Data Analyst', description: 'Data reporting and dashboards', department: 'Data' },
  { id: 6, title: 'HR Specialist', description: 'Recruiting and employee relations', department: 'Human Resources' },
  { id: 7, title: 'DevOps Engineer', description: 'CI/CD, infra and monitoring', department: 'Engineering' },
  { id: 8, title: 'Customer Success Manager', description: 'Onboard and support customers', department: 'Customer Experience' },
]

export default function Positions(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title:'', description:'', department:'' })

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const res = await fetch('/api/positions/')
        if(!mounted) return
        if(res.ok){
          const data = await res.json()
          setItems(data)
        }else{
          setItems(samplePositions)
        }
      }catch(e){
        setItems(samplePositions)
      }finally{ if(mounted) setLoading(false) }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  function openNew(){ setForm({ title:'', description:'', department:'' }); setEditing(null); setShowForm(true) }
  function openEdit(it){ setForm({...it}); setEditing(it.id); setShowForm(true) }

  async function save(e){
    e.preventDefault()
    const payload = {...form}
    if(editing){
      try{ const res = await fetch(`/api/positions/${editing}/`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const updated = await res.json(); setItems(items.map(i=> i.id===editing? updated : i)) }
        else setItems(items.map(i=> i.id===editing? {...i,...payload} : i))
      }catch(err){ setItems(items.map(i=> i.id===editing? {...i,...payload} : i)) }
    }else{
      try{ const res = await fetch(`/api/positions/`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const created = await res.json(); setItems([created, ...items]) }
        else setItems([{ id: Date.now(), ...payload }, ...items])
      }catch(err){ setItems([{ id: Date.now(), ...payload }, ...items]) }
    }
    setShowForm(false)
  }

  async function remove(id){
    if(!confirm('Delete this position?')) return
    try{ const res = await fetch(`/api/positions/${id}/`, { method:'DELETE' })
      if(res.ok){ setItems(items.filter(i=> i.id!==id)) }
      else { setItems(items.filter(i=> i.id!==id)) }
    }catch(err){ setItems(items.filter(i=> i.id!==id)) }
  }

  return (
    <div className="page-wrap">
      <header className="hero compact">
        <h1 className="title">Positions</h1>
        <p className="subtitle">Manage job positions</p>
      </header>

      <div className="section" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div></div>
        <div>
          <button className="clay-cta" onClick={openNew}>Add Position</button>
        </div>
      </div>
      
      {showForm && (
        <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}}>
          <motion.form className="modal-card glass-card" initial={{y:20}} animate={{y:0}} onSubmit={save}>
            <h3>{editing? 'Edit' : 'Add'} position</h3>
            <label>Title</label>
            <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
            <label>Department</label>
            <input value={form.department} onChange={e=>setForm({...form, department:e.target.value})} />
            <label>Description</label>
            <input value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
            <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:12}}>
              <button type="button" className="neumo-btn" onClick={()=>setShowForm(false)}>Cancel</button>
              <button type="submit" className="clay-cta">Save</button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </div>
  )
}

