import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../api'

export default function Nav() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    api.auth.me()
      .then(res => { if (mounted) setUser(res.user) })
      .catch(() => { if (mounted) setUser(null) })
    return () => { mounted = false }
  }, [])

  const handleLogout = async () => {
    try {
      await api.auth.logout()
    } catch (err) {
      console.error(err)
    }
    setUser(null)
    navigate('/login')
  }

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/">Home</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <span className="nav-user">Hi, {user.name}</span>
            <button className="btn logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
