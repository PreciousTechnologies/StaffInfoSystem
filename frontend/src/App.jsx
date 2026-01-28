import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import DashboardGrid from './components/DashboardGrid'
import Dashboard from './pages/Dashboard'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Positions from './pages/Positions'
import Employees from './pages/Employees'
import Departments from './pages/Departments'
import Reports from './pages/Reports'

const sampleItems = [
  { title: 'Employees', body: 'View and manage staff records' },
  { title: 'Departments', body: 'Create and edit departments' },
  { title: 'Positions', body: 'Manage job positions' },
  { title: 'Reports', body: 'Export and view analytics' },
  { title: 'Settings', body: 'Authentication & roles' },
  { title: 'Help', body: 'Documentation & support' }
]

function RequireAuth({ children }){
  const token = localStorage.getItem('auth_token')
  if(!token) return <Navigate to="/login" replace />
  return children
}

export default function App(){
  return (
    <BrowserRouter>
      <div className="app-root">
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/signup" element={<Signup/>} />

          {/* Protected routes rendered inside MainLayout which includes the Sidebar */}
          <Route element={<RequireAuth><MainLayout/></RequireAuth>}>
            <Route path="/" element={<Home/>} />
            <Route path="/employees" element={<Employees/>} />
            <Route path="/departments" element={<Departments/>} />
            <Route path="/positions" element={<Positions/>} />
            <Route path="/reports" element={<Reports/>} />
            <Route path="/settings" element={<Settings/>} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

function MainLayout(){
  return (
    <div className="app-root app-with-sidebar">
      <Sidebar />
      <div className="main-area">
        <Outlet />
      </div>
    </div>
  )
}

function Home(){
  return <Dashboard />
}

// Departments component moved to pages/Departments
function Settings(){ return <div className="page-wrap"><h2>Settings</h2><p className="section-lead">Placeholder.</p></div> }
