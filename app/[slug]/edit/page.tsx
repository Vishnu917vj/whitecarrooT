'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useParams } from 'next/navigation'

export default function EditPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [company, setCompany] = useState<any>({})
  const [sections, setSections] = useState<any[]>([])

  useEffect(() => {
    if (slug) fetchData()
  }, [slug])

  async function fetchData() {
    const { data: companyData } = await supabase
      .from('companies')
      .select('*')
      .eq('slug', slug)
      .single()

    setCompany(companyData || {})

    if (companyData) {
      const { data: sectionData } = await supabase
        .from('sections')
        .select('*')
        .eq('company_id', companyData.id)
        .order('order_index')

      setSections(sectionData || [])
    }
  }

  async function saveCompany() {
    await supabase.from('companies').upsert(company)
    alert('Saved!')
  }

  function addSection() {
    setSections([
      ...sections,
      { type: 'about', content: { text: '' }, order_index: sections.length }
    ])
  }

  async function saveSections() {
    for (let sec of sections) {
      await supabase.from('sections').upsert({
        ...sec,
        company_id: company.id
      })
    }
    alert('Sections Saved')
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-bold text-black">Edit Company</h1>

      <input
  className="border border-gray-300 bg-white text-black p-2 w-full rounded-md font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  placeholder="Company Name"
  value={company.name || ''}
  onChange={(e) => setCompany({ ...company, name: e.target.value })}
/>

<input
  className="border border-gray-300 bg-white text-black p-2 w-full rounded-md font-semibold placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  placeholder="Primary Color"
  value={company.primary_color || ''}
  onChange={(e) => setCompany({ ...company, primary_color: e.target.value })}
/>

      <button className="bg-blue-500 text-white px-4 py-2" onClick={saveCompany}>
        Save Company
      </button>

      <hr />

      <h2 className="font-semibold text-black">Sections</h2>

      {sections.map((sec, i) => (
        <div key={i} className="border p-3">
 <input
  className="border border-gray-300 bg-white text-black p-2 w-full rounded-md font-semibold"
  value={sec.type}
  onChange={(e) => {
    const newSecs = [...sections]
    newSecs[i].type = e.target.value
    setSections(newSecs)
  }}
/>

<textarea
  className="border border-gray-300 bg-white text-black p-2 w-full mt-2 rounded-md font-semibold"
  placeholder="Content"
  value={sec.content?.text || ''}
  onChange={(e) => {
    const newSecs = [...sections]
    newSecs[i].content = { text: e.target.value }
    setSections(newSecs)
  }}
/>
        </div>
      ))}

      <button className="bg-green-500 text-white px-4 py-2" onClick={addSection}>
        Add Section
      </button>

      <button
        className="bg-purple-500 text-white px-4 py-2 ml-2"
        onClick={saveSections}
      >
        Save Sections
      </button>
    </div>
  )
}