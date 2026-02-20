import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import api from '../api'

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true)
  const [authed, setAuthed] = useState(false)

  useEffect(() => {
    let mounted = true
    api.auth.me().then(() => { if (mounted) { setAuthed(true); setLoading(false) } }).catch(() => { if (mounted) { setAuthed(false); setLoading(false) } })
    return () => { mounted = false }
  }, [])

  if (loading) return <div>Loading...</div>
  if (!authed) return <Navigate to="/login" replace />
  return children
}
