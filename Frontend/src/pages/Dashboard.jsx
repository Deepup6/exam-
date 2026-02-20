import { useEffect, useState } from 'react'
import api from '../api'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const navigate = useNavigate()

  const load = async () => {
    try {
      const res = await api.tasks.list()
      setTasks(res.tasks || [])
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { load() }, [])

  const add = async e => {
    e.preventDefault()
    try {
      const res = await api.tasks.create({ title, description: desc })
      setTasks(prev => [res.task, ...prev])
      setTitle('')
      setDesc('')
    } catch (err) {
      console.error(err)
    }
  }

  const del = async id => {
    if (!confirm('Delete this task?')) return
    try {
      await api.tasks.remove(id)
      setTasks(prev => prev.filter(t => t._id !== id))
    } catch (err) { console.error(err) }
  }

  const toggle = async t => {
    try {
      const res = await api.tasks.update(t._id, { completed: !t.completed })
      setTasks(prev => prev.map(p => p._id === t._id ? res.task : p))
    } catch (err) { console.error(err) }
  }

  const logout = async () => {
    try {
      await api.auth.logout()
      navigate('/login')
    } catch (err) { console.error(err) }
  }

  return (
    <div className="form-container" style={{ maxWidth: 800 }}>
      <div className="topbar">
        <h2>Tasks</h2>
        <div>
          <button className="btn logout-btn" onClick={logout}>Logout</button>
        </div>
      </div>

      <form onSubmit={add} style={{ marginTop: '1rem' }}>
        <div className="form-row">
          <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
        </div>
        <button className="btn" type="submit">Add</button>
      </form>

      <ul className="task-list">
        {tasks.map(t => (
          <li key={t._id}>
            <div className="task-left">
              <input type="checkbox" checked={t.completed} onChange={() => toggle(t)} />
              <div>
                <strong>{t.title}</strong>
                <div style={{ fontSize: 13, color: '#666' }}>{t.description}</div>
              </div>
            </div>
            <div className="task-actions">
              <button className="btn" onClick={() => del(t._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
