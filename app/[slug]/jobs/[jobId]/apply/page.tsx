'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../../lib/supabase'
import { useParams } from 'next/navigation'

export default function ApplyPage() {
  const params = useParams()
  const jobId = params?.jobId as string
  const slug = params?.slug as string

  const [form, setForm] = useState({
    name: '',
    email: '',
    resume_url: '',
    cover_letter: ''
  })

  const [job, setJob] = useState<any>(null)
  const [company, setCompany] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!jobId) return

    async function fetchData() {
      const { data: job } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', jobId)
        .single()

      if (!job) return

      setJob(job)

      const { data: company } = await supabase
        .from('companies')
        .select('*')
        .eq('id', job.company_id)
        .single()

      setCompany(company)
    }

    fetchData()
  }, [jobId])

  async function handleApply(e: any) {
    e.preventDefault()

    if (!form.name || !form.email) {
      alert('Please fill required fields')
      return
    }

    setLoading(true)

    await supabase.from('applications').insert({
      ...form,
      job_id: jobId
    })

    setLoading(false)

    alert('Application submitted 🚀')

    setForm({
      name: '',
      email: '',
      resume_url: '',
      cover_letter: ''
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* 🎨 HERO */}
      <div className="relative h-[200px]">
        {company?.banner_url && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${company.banner_url})` }}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 flex items-center h-full max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4">
            {company?.logo_url && (
              <img
                src={company.logo_url}
                className="w-14 h-14 rounded-xl bg-white"
              />
            )}
            <div>
              <h1 className="text-2xl font-bold text-white">
                Apply for {job?.title}
              </h1>
              <p className="text-gray-200">
                {company?.name}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div className="max-w-xl mx-auto p-6">

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Your Details
          </h2>

          <form onSubmit={handleApply} className="space-y-4">

            <input
              placeholder="Full Name *"
              className="border p-3 w-full rounded-lg"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Email *"
              type="email"
              className="border p-3 w-full rounded-lg"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              placeholder="Resume URL (Google Drive / Portfolio)"
              className="border p-3 w-full rounded-lg"
              value={form.resume_url}
              onChange={(e) =>
                setForm({ ...form, resume_url: e.target.value })
              }
            />

            <textarea
              placeholder="Cover Letter"
              className="border p-3 w-full rounded-lg h-32"
              value={form.cover_letter}
              onChange={(e) =>
                setForm({
                  ...form,
                  cover_letter: e.target.value
                })
              }
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-white rounded-lg font-medium"
              style={{
                backgroundColor:
                  company?.primary_color || '#2563eb'
              }}
            >
              {loading ? 'Submitting...' : 'Submit Application'}
            </button>

          </form>

        </div>
      </div>
    </div>
  )
}