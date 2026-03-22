'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function JobsPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [jobs, setJobs] = useState<any[]>([])
  const [company, setCompany] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
const [locationFilter, setLocationFilter] = useState('')
const [jobTypeFilter, setJobTypeFilter] = useState('')

  useEffect(() => {
    if (!slug) return

    async function fetchData() {
      setLoading(true)

      const { data: company } = await supabase
        .from('companies')
        .select('*')
        .eq('slug', slug)
        .single()

      if (!company) return

      setCompany(company)

      const { data: jobs } = await supabase
        .from('jobs')
        .select('*')
        .eq('company_id', company.id)

      setJobs(jobs || [])
      setLoading(false)
    }

    fetchData()
  }, [slug])
 const locations = [...new Set(jobs.map(j => j.location))]
    const jobTypes = [...new Set(jobs.map(j => j.job_type))]
  const filteredJobs = jobs.filter((job) => {
  const matchesSearch = job.title
    ?.toLowerCase()
    .includes(search.toLowerCase())

  const matchesLocation = locationFilter
    ? job.location === locationFilter
    : true

  const matchesJobType = jobTypeFilter
    ? job.job_type === jobTypeFilter
    : true

  return matchesSearch && matchesLocation && matchesJobType
})

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50">

      <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">

</div>

      {/* 🎨 HERO */}
      <div className="relative h-[220px]">
        {company?.banner_url && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${company.banner_url})` }}
          />
        )}

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 h-full flex items-center max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-4">
            {company?.logo_url && (
              <img
                src={company.logo_url}
                className="w-16 h-16 rounded-xl bg-white"
              />
            )}
            <div>
              <h1 className="text-3xl font-bold text-white">
                Jobs at {company?.name}
              </h1>
              <p className="text-gray-200">
                Explore opportunities & grow with us 🚀
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
{/* CONTENT */}
<div className="max-w-6xl mx-auto px-6 py-10 text-black">

  {/* 🔍 FILTER BAR */}
  <div className="bg-white p-5 rounded-2xl shadow-md mb-8 border flex flex-col md:flex-row md:items-center gap-4 text-black">

    {/* Search */}
    <div className="flex-1">
      <input
        type="text"
        placeholder="🔍 Search job titles..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-black"
      />
    </div>

    {/* Location */}
    <select
      value={locationFilter}
      onChange={(e) => setLocationFilter(e.target.value)}
      className="border px-4 py-2 rounded-lg bg-white text-black"
    >
      <option value="">📍 All Locations</option>
      {locations.map((loc) => (
        <option key={loc} value={loc}>
          {loc}
        </option>
      ))}
    </select>

    {/* Job Type */}
    <select
      value={jobTypeFilter}
      onChange={(e) => setJobTypeFilter(e.target.value)}
      className="border px-4 py-2 rounded-lg bg-white text-black"
    >
      <option value="">💼 All Job Types</option>
      {jobTypes.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>

    {/* Clear */}
    <button
      onClick={() => {
        setSearch('')
        setLocationFilter('')
        setJobTypeFilter('')
      }}
      className="text-sm font-medium text-blue-600 hover:underline"
    >
      Clear
    </button>
  </div>

  {/* JOBS */}
  {filteredJobs.length === 0 && jobs.length > 0 && (
  <div className="bg-white p-10 text-black rounded-2xl text-center shadow">
    <p className="text-gray-600 text-black text-lg">
      No jobs match your filters 😕
    </p>
  </div>
)}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {filteredJobs.map((job) => (
      <div
  key={job.id}
  className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-xl transition duration-200"
>
  <h2 className="text-xl text-black font-semibold text-gray-900">
    {job.title}
  </h2>

  <p className="text-gray-500 text-black mt-1">
    📍 {job.location} • 💼 {job.job_type}
  </p>

  {/* Extra info */}
  <div className="flex flex-wrap gap-2 mt-3 text-xs text-black">
    {job.experience && (
      <span className="bg-gray-100 px-2 py-1 rounded text-black">
        {job.experience}
      </span>
    )}
    {job.work_policy && (
      <span className="bg-gray-100 px-2 py-1 rounded text-black">
        {job.work_policy}
      </span>
    )}
  </div>

  {/* Actions */}
  <div className="flex items-center justify-between mt-5 text-black">
    <Link
      href={`/${slug}/jobs/${job.id}`}
      className="text-sm text-gray-600 hover:text-black text-black"
    >
      View details →
    </Link>

    <Link
      href={`/${slug}/jobs/${job.id}/apply`}
      className="px-4 py-2 text-white rounded-lg font-medium hover:opacity-90"
      style={{
        backgroundColor:
          company?.primary_color || '#2563eb'
      }}
    >
      Apply
    </Link>
  </div>
</div>
    ))}
  </div>
    </div>
    </div>
  )
}