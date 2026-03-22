'use client'

import { useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    async function handleAuth() {
      // 1. Get logged-in user
      const { data: { user } } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      // 2. Get stored registration data
      const stored = localStorage.getItem('registerData')

      if (!stored) {
        // normal login
        router.push('/dashboard')
        return
      }

      const form = JSON.parse(stored)

      // 3. Check if company already exists
      const { data: existing } = await supabase
        .from('companies')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (!existing) {
        // 4. Create company
        await supabase.from('companies').insert({
          name: form.companyName,
          slug: form.slug,
          user_id: user.id
        })
      }

      // 5. Cleanup
      localStorage.removeItem('registerData')

      // 6. Redirect
      router.push(`/${form.slug}/admin`)
    }

    handleAuth()
  }, [])

  return <p className="p-6">Logging you in...</p>
}