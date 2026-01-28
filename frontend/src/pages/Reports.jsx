import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend
} from 'recharts'

const sampleStaff = [
  { id: 1, name: 'Aisha Mwangi', position: 'Software Engineer', department: 'Engineering', status: 'Active', start_date: '2023-02-10' },
  { id: 2, name: 'John Doe', position: 'Product Manager', department: 'Product', status: 'Active', start_date: '2022-11-05' },
  { id: 3, name: 'Jane Smith', position: 'QA Engineer', department: 'Engineering', status: 'On leave', start_date: '2021-07-21' },
  { id: 4, name: 'Maria Lopez', position: 'UX Designer', department: 'Design', status: 'Active', start_date: '2024-01-12' },
  { id: 5, name: 'Ken Okoye', position: 'Data Analyst', department: 'Data', status: 'Active', start_date: '2023-09-03' },
  { id: 6, name: 'Zoe Chen', position: 'HR Specialist', department: 'Human Resources', status: 'Active', start_date: '2020-05-30' },
  { id: 7, name: 'Omar Farah', position: 'DevOps Engineer', department: 'Engineering', status: 'Active', start_date: '2022-03-18' },
  { id: 8, name: 'Lina Patel', position: 'Customer Success Manager', department: 'Customer Experience', status: 'Active', start_date: '2024-06-01' },
]

const sampleHeadcountTrend = [
  { month: '2023-01', headcount: 8 },
  { month: '2023-04', headcount: 9 },
  { month: '2023-07', headcount: 10 },
  { month: '2023-10', headcount: 12 },
  { month: '2024-01', headcount: 13 },
  { month: '2024-04', headcount: 14 },
  { month: '2024-07', headcount: 15 },
]

export default function Reports(){
  const [staff, setStaff] = useState([])
  const [filterDept, setFilterDept] = useState('All')
  const [filterPosition, setFilterPosition] = useState('All')
  const [fromDate, setFromDate] = useState('2020-01-01')
  const [toDate, setToDate] = useState(new Date().toISOString().slice(0,10))

  useEffect(()=>{
    // try real API, fallback to sample data
    let mounted = true
    async function load(){
      try{
        const res = await fetch('/api/staff/')
        if(!mounted) return
        if(res.ok){ const data = await res.json(); setStaff(data) }
        else setStaff(sampleStaff)
      }catch(e){ setStaff(sampleStaff) }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  const departments = useMemo(()=>['All', ...Array.from(new Set(staff.map(s=>s.department).concat(sampleStaff.map(s=>s.department))))], [staff])
  const positions = useMemo(()=>['All', ...Array.from(new Set(staff.map(s=>s.position).concat(sampleStaff.map(s=>s.position))))], [staff])

  const filtered = staff.filter(s=>{
    if(filterDept !== 'All' && s.department !== filterDept) return false
    if(filterPosition !== 'All' && s.position !== filterPosition) return false
    if(new Date(s.start_date) < new Date(fromDate)) return false
    if(new Date(s.start_date) > new Date(toDate)) return false
    return true
  })

  // summary metrics
  const total = filtered.length
  const active = filtered.filter(s=>s.status==='Active').length
  const onLeave = filtered.filter(s=>s.status==='On leave').length
  const newHires = filtered.filter(s=> new Date(s.start_date) > new Date(new Date().setMonth(new Date().getMonth()-6))).length

  function exportCSV(){
    const rows = [['ID','Name','Position','Department','Status','Start date'], ...filtered.map(r=>[r.id,r.name,r.position,r.department,r.status,r.start_date])]
    const csv = rows.map(r=>r.map(c=>`"${(''+c).replace(/"/g,'""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'staff-report.csv'; a.click(); URL.revokeObjectURL(url)
  }

  return (
    <div className="page-wrap">
      <header className="hero compact">
        <h1 className="title">Reports</h1>
        <p className="subtitle">Staff reports, exports and visual analytics</p>
      </header>

      <div className="section" style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>Department</label>
          <select value={filterDept} onChange={e=>setFilterDept(e.target.value)}>
            {departments.map(d=> <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>Position</label>
          <select value={filterPosition} onChange={e=>setFilterPosition(e.target.value)}>
            {positions.map(p=> <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>From</label>
          <input type="date" value={fromDate} onChange={e=>setFromDate(e.target.value)} />
        </div>

        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <label>To</label>
          <input type="date" value={toDate} onChange={e=>setToDate(e.target.value)} />
        </div>

        <div style={{marginLeft:'auto',display:'flex',gap:8}}>
          <button className="neumo-btn" onClick={exportCSV}>Export CSV</button>
          <button className="neumo-btn">Export PDF</button>
        </div>
      </div>

      <div className="section bento" style={{alignItems:'stretch'}}>
        <motion.div className="glass-card" layout initial={{opacity:0}} animate={{opacity:1}}>
          <h3 className="card-title">Total staff</h3>
          <div className="card-body large">{total}</div>
        </motion.div>
        <motion.div className="glass-card" layout initial={{opacity:0}} animate={{opacity:1}}>
          <h3 className="card-title">Active</h3>
          <div className="card-body large">{active}</div>
        </motion.div>
        <motion.div className="glass-card" layout initial={{opacity:0}} animate={{opacity:1}}>
          <h3 className="card-title">On leave</h3>
          <div className="card-body large">{onLeave}</div>
        </motion.div>
        <motion.div className="glass-card" layout initial={{opacity:0}} animate={{opacity:1}}>
          <h3 className="card-title">New hires (6m)</h3>
          <div className="card-body large">{newHires}</div>
        </motion.div>
      </div>

      <div className="section" style={{display:'flex',gap:16,alignItems:'stretch'}}>
        <div style={{flex:1, minHeight:260}}>
          <h4>Headcount trend</h4>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={sampleHeadcountTrend} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="headcount" stroke="#8884d8" strokeWidth={3} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{flex:1, minHeight:260}}>
          <h4>By department</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={computeByDepartment(filtered)} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="department" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="section">
        <h4>Staff list</h4>
        <div className="table">
          <div className="table-head">
            <div>Name</div>
            <div>Position</div>
            <div>Department</div>
            <div>Status</div>
            <div>Start date</div>
          </div>
          {filtered.map(s=> (
            <div className="table-row" key={s.id}>
              <div>{s.name}</div>
              <div>{s.position}</div>
              <div>{s.department}</div>
              <div>{s.status}</div>
              <div>{s.start_date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function computeByDepartment(list){
  const map = {}
  const source = list.length? list : sampleStaff
  source.forEach(s=>{ map[s.department] = (map[s.department]||0)+1 })
  return Object.keys(map).map(k=>({ department: k, count: map[k] }))
}
