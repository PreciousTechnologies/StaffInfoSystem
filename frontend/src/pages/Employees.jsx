import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const sampleEmployees = [
  { id: 1, first_name: 'Alice', last_name: 'Kilonzo', email: 'alice@example.com', phone_number: '+254700111222', position: 'Software Engineer', department: 'Engineering', date_joined: '2022-04-01' },
  { id: 2, first_name: 'Brian', last_name: 'Mwangi', email: 'brian@example.com', phone_number: '+254700333444', position: 'Product Manager', department: 'Product', date_joined: '2021-09-12' },
]

export default function Employees(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ first_name:'', last_name:'', email:'', phone_number:'', position:'', department:'', date_joined:'' })

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const res = await fetch('/api/staff/')
        if(!mounted) return
        if(res.ok){
          const data = await res.json()
          setItems(data)
        }else{
          setItems(sampleEmployees)
        }
      }catch(e){
        setItems(sampleEmployees)
      }finally{ if(mounted) setLoading(false) }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  function openNew(){ setForm({ first_name:'', last_name:'', email:'', phone_number:'', position:'', department:'', date_joined:'' }); setEditing(null); setShowForm(true) }
  function openEdit(it){ setForm({...it}); setEditing(it.id); setShowForm(true) }

  async function save(e){
    e.preventDefault()
    const payload = {...form}
    if(editing){
      try{ const res = await fetch(`/api/staff/${editing}/`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const updated = await res.json(); setItems(items.map(i=> i.id===editing? updated : i)) }
        else setItems(items.map(i=> i.id===editing? {...i,...payload} : i))
      }catch(err){ setItems(items.map(i=> i.id===editing? {...i,...payload} : i)) }
    }else{
      try{ const res = await fetch(`/api/staff/`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
        if(res.ok){ const created = await res.json(); setItems([created, ...items]) }
        else setItems([{ id: Date.now(), ...payload }, ...items])
      }catch(err){ setItems([{ id: Date.now(), ...payload }, ...items]) }
    }
    setShowForm(false)
  }

  async function remove(id){
    if(!confirm('Delete this employee?')) return
    try{ const res = await fetch(`/api/staff/${id}/`, { method:'DELETE' })
      if(res.ok){ setItems(items.filter(i=> i.id!==id)) }
      else { setItems(items.filter(i=> i.id!==id)) }
    }catch(err){ setItems(items.filter(i=> i.id!==id)) }
  }

  return (
    <div className="page-wrap">
      <header className="hero compact">
        <h1 className="title">Employees</h1>
        <p className="subtitle">View and manage staff records</p>
      </header>

      <div className="section" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div></div>
        <div>
          <button className="clay-cta" onClick={openNew}>Add Employee</button>
        </div>
      </div>

      <div className="section">
        {loading ? <div>Loading…</div> : (
          <div className="table">
            <div className="table-head">
              <div>Full name</div>
              <div>Position</div>
              <div>Department</div>
              <div>Date joined</div>
              <div>Actions</div>
            </div>
            {items.map(it=> (
              <div className="table-row" key={it.id}>
                <div>{it.first_name} {it.last_name}</div>
                <div>{it.position}</div>
                <div>{it.department}</div>
                <div>{it.date_joined}</div>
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
            <h3>{editing? 'Edit' : 'Add'} employee</h3>
            <label>First name</label>
            <input value={form.first_name} onChange={e=>setForm({...form, first_name:e.target.value})} />
            <label>Last name</label>
            <input value={form.last_name} onChange={e=>setForm({...form, last_name:e.target.value})} />
            <label>Email</label>
            <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
            <label>Phone</label>
            <input value={form.phone_number} onChange={e=>setForm({...form, phone_number:e.target.value})} />
            <label>Position</label>
            <input value={form.position} onChange={e=>setForm({...form, position:e.target.value})} />
            <label>Department</label>
            <input value={form.department} onChange={e=>setForm({...form, department:e.target.value})} />
            <label>Date joined</label>
            <input type="date" value={form.date_joined} onChange={e=>setForm({...form, date_joined:e.target.value})} />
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
