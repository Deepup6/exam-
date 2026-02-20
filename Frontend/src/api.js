const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function request(path, opts = {}) {
  const res = await fetch(API_URL + path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...opts
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw data
  return data
}

export const auth = {
  register: (payload) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me')
}

export const tasks = {
  list: () => request('/api/tasks'),
  create: (payload) => request('/api/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) => request(`/api/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => request(`/api/tasks/${id}`, { method: 'DELETE' })
}

export default { auth, tasks }
