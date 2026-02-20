import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import '../App.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) { setError('Email and password required'); return }
    setLoading(true)
    try {
      await api.auth.login(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err?.error || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="page-wrapper">
      <div className="form-container" style={{ position: 'relative' }}>
        <div className="page-header">
          <div>
            <div className="site-title">Task <span className="brand-accent">Manager</span></div>
            <div className="hero-sub">Welcome back — sign in to continue.</div>
          </div>
          <div className="inline-actions">Don't have an account? <Link to="/register">Register</Link></div>
        </div>

        <h2 style={{ marginTop: 0 }}>Login</h2>
        <form onSubmit={onSubmit}>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" required />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={onChange} autoComplete="current-password" required />
        </div>
        <div className="form-row">
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Login'}</button>
        </div>
        {error && <p className="error">{error}</p>}
      </form>
      </div>
    </div>
  )
}
