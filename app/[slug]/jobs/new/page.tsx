'use client'

import { useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useParams, useRouter } from 'next/navigation'

export default function NewJobPage() {
  const params = useParams()
  const router = useRouter()
  const slug = params.slug as string

  const [job, setJob] = useState({
    title: '',
    location: '',
    job_type: '',
    description: '',
    experience: '',
    salary: '',
    employment_type: '',
    department: '',
    work_policy: ''
  })

  const [loading, setLoading] = useState(false)

  async function createJob(e: any) {
    e.preventDefault()
    setLoading(true)

    // get company
    const { data: company } = await supabase
      .from('companies')
      .select('*')
      .eq('slug', slug)
      .single()

    if (!company) return alert('Company not found')

    await supabase.from('jobs').insert({
      ...job,
      company_id: company.id
    })

    alert('Job Created 🚀')
    router.push(`/${slug}/jobs`)
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4">
      <h1 className="text-xl font-bold text-black">Post a Job</h1>

      {Object.keys(job).map((key) => (
        <input
          key={key}
          placeholder={key}
          className="border bg-white text-black p-2 w-full rounded-md"
          value={(job as any)[key]}
          onChange={(e) =>
            setJob({ ...job, [key]: e.target.value })
          }
        />
      ))}

      <button
        onClick={createJob}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? 'Posting...' : 'Post Job'}
      </button>
    </div>
  )
}