import { supabase } from './supabase'

export async function registerUser({ name, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password
  })
  if (error) return { ok: false, error: error.message }

  if (data.user) {
    await supabase.from('profiles').upsert({
      id: data.user.id,
      name: name.trim()
    })
  }
  return { ok: true }
}

export async function loginUser({ email, password }) {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password
  })
  if (error) return { ok: false, error: error.message }
  return { ok: true }
}

export async function logoutUser() {
  await supabase.auth.signOut()
}

export async function getSession() {
  const { data } = await supabase.auth.getSession()
  return data.session
}
