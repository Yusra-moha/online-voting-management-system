import { useMemo, useState } from 'react'
import { authApi } from '../api/authApi'
import { validateEmail, validatePassword } from '../utils/validation'
import { AuthContext } from './auth-context'

const USER_KEY = 'voting_user'
const ALLOWED_ROLES = ['Admin', 'Voter']

const toSafeUser = (user) => {
  const safeUser = {
    userID: user?.userID,
    fullName: user?.fullName,
    email: user?.email,
    role: user?.role,
  }

  if (!safeUser.userID || !safeUser.fullName || !safeUser.email || !ALLOWED_ROLES.includes(safeUser.role)) {
    return null
  }

  return safeUser
}

const readStoredUser = () => {
  const raw = sessionStorage.getItem(USER_KEY) || localStorage.getItem(USER_KEY)

  if (!raw) return null

  try {
    const user = toSafeUser(JSON.parse(raw))
    if (!user) clearStorage()
    return user
  } catch {
    clearStorage()
    return null
  }
}

const clearStorage = () => {
  sessionStorage.removeItem(USER_KEY)
  localStorage.removeItem(USER_KEY)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = async (email, password, remember = false) => {
    const emailError = validateEmail(email)
    const passwordError = validatePassword(password)
    if (emailError || passwordError) throw new Error(emailError || passwordError)

    const response = await authApi.getUsers()
    const users = Array.isArray(response) ? response : []
    const normalizedEmail = String(email).trim().toLowerCase()
    const normalizedPassword = String(password)

    const authenticatedUser = users.find((item) =>
      String(item.email || '').trim().toLowerCase() === normalizedEmail &&
      String(item.passwordHash || '') === normalizedPassword,
    )

    if (!authenticatedUser) {
      throw new Error('Invalid email or password.')
    }

    const safeUser = toSafeUser(authenticatedUser)
    if (!safeUser) throw new Error('Invalid email or password.')

    clearStorage()
    const storage = remember ? localStorage : sessionStorage
    storage.setItem(USER_KEY, JSON.stringify(safeUser))
    setUser(safeUser)
    return safeUser
  }

  const logout = () => {
    clearStorage()
    setUser(null)
  }

  const value = useMemo(() => ({
    user,
    login,
    logout,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'Admin',
    isVoter: user?.role === 'Voter',
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
