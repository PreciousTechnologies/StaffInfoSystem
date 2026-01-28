import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const sampleDepartments = [
  { id:1, department_name: 'Engineering', description: 'Product and platform engineering' },
  { id:2, department_name: 'HR', description: 'Human resources and recruiting' }
]

export default function Departments(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ department_name:'', description:'' })

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const res = await fetch('/api/departments/')
        if(!mounted) return
        if(res.ok){ const data = await res.json(); setItems(data) }
        else setItems(sampleDepartments)
      }catch(e){ setItems(sampleDepartments) }
      finally{ if(mounted) setLoading(false) }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  function openNew(){ setForm({ department_name:'', description:'' }); setEditing(null); setShowForm(true) }
  function openEdit(it){ setForm({...it}); setEditing(it.id); setShowForm(true) }

  async function save(e){
    e.preventDefault(); const payload = {...form}
    if(editing){
      try{ const res = await fetch(`/api/departments/${editing}/`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const updated = await res.json(); setItems(items.map(i=> i.id===editing? updated : i)) }
        else setItems(items.map(i=> i.id===editing? {...i,...payload} : i))
      }catch(err){ setItems(items.map(i=> i.id===editing? {...i,...payload} : i)) }
    }else{
      try{ const res = await fetch(`/api/departments/`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const created = await res.json(); setItems([created, ...items]) }
        else setItems([{ id: Date.now(), ...payload }, ...items])
      }catch(err){ setItems([{ id: Date.now(), ...payload }, ...items]) }
    }
    setShowForm(false)
  }

  async function remove(id){ if(!confirm('Delete this department?')) return
    try{ const res = await fetch(`/api/departments/${id}/`, { method:'DELETE' })
      if(res.ok){ setItems(items.filter(i=> i.id!==id)) } else setItems(items.filter(i=> i.id!==id))
    }catch(err){ setItems(items.filter(i=> i.id!==id)) }
  }

  return (
    <div className="page-wrap">
      <header className="hero compact">
        <h1 className="title">Departments</h1>
        <p className="subtitle">Create and manage departments</p>
      </header>

      <div className="section" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div></div>
        <div>
          <button className="clay-cta" onClick={openNew}>Add Department</button>
        </div>
      </div>

      <div className="section">
        {loading ? <div>Loading…</div> : (
          <div className="table">
            <div className="table-head"><div>Name</div><div>Description</div><div></div></div>
            {items.map(it=> (
              <div className="table-row" key={it.id} style={{gridTemplateColumns:'2fr 4fr 180px'}}>
                <div>{it.department_name}</div>
                <div>{it.description}</div>
                <div>
                  <button className="neumo-btn" onClick={()=>openEdit(it)}>Edit</button>
                  <button className="neumo-btn" onClick={()=>remove(it.id)} style={{marginLeft:8}}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}}>
          <motion.form className="modal-card glass-card" initial={{y:20}} animate={{y:0}} onSubmit={save}>
            <h3>{editing? 'Edit' : 'Add'} department</h3>
            <label>Name</label>
            <input value={form.department_name} onChange={e=>setForm({...form, department_name:e.target.value})} />
            <label>Description</label>
            <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} rows={4} />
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
