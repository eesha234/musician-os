import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

// Read from localStorage synchronously on first load
function getStoredUser() {
  try {
    const stored = localStorage.getItem('mos_user')
    return stored ? JSON.parse(stored) : null
  } catch { return null }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)

  const save = (u) => {
    localStorage.setItem('mos_user', JSON.stringify(u))
    setUser(u)
  }

  const login = (email, password) => {
    const stored = getStoredUser()
    if (stored && stored.email === email) {
      setUser(stored)
      return true
    }
    return false
  }

  const signup = (data) => {
    const u = {
      name: data.name?.trim() || '',
      handle: (data.name || '').toLowerCase().replace(/\s+/g, '.'),
      email: data.email?.trim() || '',
      avatar: (data.name || 'A').charAt(0).toUpperCase(),
      genre: [],
      instruments: [],
      city: '',
      bio: '',
      instagram: '',
      spotify: '',
      albums: [],
      shows: [],
    }
    save(u)
    return true
  }

  const logout = () => {
    localStorage.removeItem('mos_user')
    setUser(null)
  }

  const updateUser = (data) => {
    const current = getStoredUser() || user || {}
    const u = { ...current, ...data }
    if (data.name) {
      u.avatar = data.name.trim().charAt(0).toUpperCase()
      u.handle = data.name.trim().toLowerCase().replace(/\s+/g, '.')
    }
    save(u)
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
