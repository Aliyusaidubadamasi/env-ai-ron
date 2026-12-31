const USERS_KEY = 'envairon_users'
const SESSION_KEY = 'envairon_session'

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

export function registerUser({ name, email, password }) {
  const users = getUsers()
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase())
  if (exists) {
    return { ok: false, error: 'An account with this email already exists.' }
  }
  const newUser = { name: name.trim(), email: email.trim(), password }
  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: newUser.name, email: newUser.email }))
  return { ok: true }
}

export function loginUser({ email, password }) {
  const users = getUsers()
  const found = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
  )
  if (!found) {
    return { ok: false, error: 'Invalid email or password. Please check or register first.' }
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ name: found.name, email: found.email }))
  return { ok: true }
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
  } catch {
    return null
  }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}
