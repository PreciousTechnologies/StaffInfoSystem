import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    // simple mock auth: store token in localStorage
    if(email && password){
      localStorage.setItem('auth_token','demo-token')
      navigate('/')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card glass-card" onSubmit={handleSubmit}>
        <h2>Sign in</h2>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="••••••••" />
        <div className="auth-actions">
          <button className="clay-cta" type="submit">Login</button>
          <Link to="/signup" className="neumo-btn">Sign up</Link>
        </div>
      </form>
    </div>
  )
}
