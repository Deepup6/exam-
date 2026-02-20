import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'
import '../App.css'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('Please fill all fields')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      await api.auth.register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err?.error || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="page-wrapper">
      <div className="form-container" style={{ position: 'relative' }}>
        <div className="page-header">
          <div>
            <div className="site-title">Task <span className="brand-accent">Manager</span></div>
            <div className="hero-sub">Create your free account and manage tasks easily.</div>
          </div>
          <div className="inline-actions">Already have an account? <Link to="/login">Login</Link></div>
        </div>

        <h2 style={{ marginTop: 0 }}>Register</h2>
        <form onSubmit={onSubmit}>
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} autoComplete="name" />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" required />
        </div>
        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" value={form.password} onChange={onChange} minLength={6} autoComplete="new-password" required />
        </div>
        <div className="form-row">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={onChange} minLength={6} autoComplete="new-password" required />
        </div>

        <div className="form-row">
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Registering…' : 'Create account'}</button>
        </div>
        {error && <p className="error">{error}</p>}
      </form>
      </div>
    </div>
  )
}
