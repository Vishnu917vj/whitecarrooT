'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleLogin(e: any) {
    e.preventDefault()
    setLoading(true)

    const redirectTo = `${process.env.NEXT_PUBLIC_SUPABASE_REDIRECT_URL}/auth/callback` || `${window.location.origin}/auth/callback`

const { error } = await supabase.auth.signInWithOtp({
  email,
  options: {
    emailRedirectTo: redirectTo
  }
})

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Check your email for login link 🚀')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-gray-900">
          Recruiter Login
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="border border-gray-300 p-3 w-full rounded-lg text-black font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold p-3 rounded-lg disabled:opacity-50"
        >
          {loading ? 'Sending...' : 'Send Magic Link'}
        </button>

        {message && (
          <p className="text-sm text-center text-gray-600">{message}</p>
        )}
      </form>
    </div>
  )
}