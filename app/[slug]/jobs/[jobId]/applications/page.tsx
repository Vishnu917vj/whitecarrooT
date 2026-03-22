'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../../../lib/supabase'
import { useParams } from 'next/navigation'

export default function ApplicationsPage() {
  const { jobId } = useParams()
  const [applications, setApplications] = useState<any[]>([])

  useEffect(() => {
    fetchApplications()
  }, [jobId])

  async function fetchApplications() {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('job_id', jobId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error)
      return
    }

    setApplications(data || [])
  }

  async function updateStatus(id: string, status: string) {
    await supabase
      .from('applications')
      .update({ status })
      .eq('id', id)

    fetchApplications() // refresh
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-black">
        Applications Dashboard
      </h1>

      {applications.length === 0 && (
        <p className="text-gray-600 mt-4">
          No applications yet.
        </p>
      )}

      {applications.map((app) => (
        <div key={app.id} className="border p-4 mt-4 bg-white rounded-lg">
          <h2 className="font-bold text-black">{app.name}</h2>

          <p className="text-gray-600">{app.email}</p>

          <a
            href={app.resume_url}
            target="_blank"
            className="text-blue-600 underline"
          >
            View Resume
          </a>

          <p className="mt-2 text-gray-700">
            {app.cover_letter}
          </p>

          <p className="mt-2">
            Status: <b>{app.status}</b>
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => updateStatus(app.id, 'shortlisted')}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Shortlist
            </button>

            <button
              onClick={() => updateStatus(app.id, 'rejected')}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}