import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Signup(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    // mock signup: just store token
    if(email && password){
      localStorage.setItem('auth_token','demo-token')
      navigate('/')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card glass-card" onSubmit={handleSubmit}>
        <h2>Create account</h2>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Choose a password" />
        <div className="auth-actions">
          <button className="clay-cta" type="submit">Sign up</button>
          <Link to="/login" className="neumo-btn">Sign in</Link>
        </div>
      </form>
    </div>
  )
}
