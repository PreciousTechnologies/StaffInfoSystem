import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">StaffSys</div>
      <nav className="sidebar-nav">
        <NavLink to="/" end className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Dashboard</NavLink>
        <NavLink to="/employees" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Employees</NavLink>
        <NavLink to="/departments" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Departments</NavLink>
        <NavLink to="/positions" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Positions</NavLink>
        <NavLink to="/reports" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Reports</NavLink>
        <NavLink to="/settings" className={({isActive})=> isActive? 'nav-item active':'nav-item'}>Settings</NavLink>
      </nav>
    </aside>
  )
}
