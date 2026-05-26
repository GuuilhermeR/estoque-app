import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const MOCK_USERS = [
  { username: 'admin', password: 'admin', nome: 'Administrador', role: 'admin' },
  { username: 'user', password: 'user', nome: 'Usuário Padrão', role: 'user' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const login = useCallback((username, password) => {
    const found = MOCK_USERS.find(
      (u) => u.username === username && u.password === password
    )
    if (found) {
      const { password: _, ...safeUser } = found
      setUser(safeUser)
      return { ok: true }
    }
    return { ok: false, error: 'Usuário ou senha inválidos' }
  }, [])

  const logout = useCallback(() => setUser(null), [])

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
