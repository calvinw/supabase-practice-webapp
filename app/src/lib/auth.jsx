// Signing in and out, with real accounts in Supabase.
//
// The provider below keeps track of who is signed in. It wraps the whole app
// (see main.jsx), so any page can ask useUser() who that is. useUser()
// answers undefined while the app is still checking, null when nobody is
// signed in, and the person's details (including their email) when someone is.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

// Returns { user, session }. session is null when Supabase wants the person
// to confirm their email before they can sign in.
export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data.user
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Turns Supabase's error messages into short, everyday words for the page.
export function plainAuthError(error) {
  const message = error?.message ?? ''
  if (message.includes('Invalid login credentials')) return 'That email and password do not match an account.'
  if (message.includes('already registered')) return 'There is already an account with that email. Try signing in.'
  if (message.includes('Password should be')) return 'Please use a password with at least 6 characters.'
  if (message.includes('valid email')) return 'Please type a valid email address.'
  if (message.includes('Email not confirmed')) return 'Please confirm your email first, then sign in.'
  return 'Something went wrong. Please try again.'
}
