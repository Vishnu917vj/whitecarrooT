'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    companyName: '',
    slug: '',
    email: ''
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleRegister(e: any) {
    e.preventDefault()
    setLoading(true)

    try {
      localStorage.setItem('registerData', JSON.stringify(form))
         const redirectTo = `${process.env.NEXT_PUBLIC_SUPABASE_REDIRECT_URL}/auth/callback` || `${window.location.origin}/auth/callback`

      const { error } = await supabase.auth.signInWithOtp({
        email: form.email,
        options: {
          emailRedirectTo: redirectTo
        }
      })

      if (error) throw error

      setMessage('Check your email to complete registration 🚀')

    } catch (err: any) {
      setMessage(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-gray-900">
          Create Recruiter Account
        </h1>

        {/* Name */}
        <input
          placeholder="Your Name"
          className="border border-gray-300 p-3 w-full rounded-lg text-black font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        {/* Company Name */}
        <input
          placeholder="Company Name"
          className="border border-gray-300 p-3 w-full rounded-lg text-black font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.companyName}
          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
        />

        {/* Slug */}
        <input
          placeholder="Company Slug (e.g. google)"
          className="border border-gray-300 p-3 w-full rounded-lg text-black font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.slug}
          onChange={(e) =>
            setForm({
              ...form,
              slug: e.target.value.toLowerCase().replace(/\s+/g, '-')
            })
          }
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          required
          className="border border-gray-300 p-3 w-full rounded-lg text-black font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Account'}
        </button>

        {/* Message */}
        {message && (
          <p className="text-sm text-center text-gray-700 font-medium">
            {message}
          </p>
        )}
      </form>
    </div>
  )
}