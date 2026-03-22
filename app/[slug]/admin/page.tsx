'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useParams } from 'next/navigation'

export default function AdminPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [company, setCompany] = useState<any>(null)
  const [sections, setSections] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (slug) fetchData()
  }, [slug])

  async function fetchData() {
    setLoading(true)

    const { data: company } = await supabase
      .from('companies')
      .select('*')
      .eq('slug', slug)
      .single()

    if (!company) return

    setCompany(company)

    const { data: sections } = await supabase
      .from('sections')
      .select('*')
      .eq('company_id', company.id)
      .order('order_index')

    setSections(sections || [])
    setLoading(false)
  }

async function saveSections() {
  for (let sec of sections) {
    await supabase.from('sections').upsert({
      ...sec,
      company_id: company.id
    })
  }

  alert('Sections Saved!')
}


async function syncSections() {
  const newSections = sections.filter((s) =>
    s.id.startsWith('temp-')
  )

  const existingSections = sections.filter(
    (s) => !s.id.startsWith('temp-')
  )

const existingIds = existingSections.map((s) => s.id)

await supabase
  .from('sections')
  .delete()
  .eq('company_id', company.id)
  .not('id', 'in', `(${existingIds.length ? existingIds.map(id => `'${id}'`).join(',') : "''"})`)

  // ✅ Update existing
  for (let sec of existingSections) {
    await supabase
      .from('sections')
      .update({
        type: sec.type,
        content: sec.content,
        order_index: sec.order_index
      })
      .eq('id', sec.id)
  }

  // ✅ Insert new
  for (let sec of newSections) {
    await supabase.from('sections').insert({
      company_id: company.id,
      type: sec.type,
      content: sec.content,
      order_index: sec.order_index
    })
  }

  alert('All changes saved!')
  fetchData() // refresh
}

function moveSection(index: number, direction: 'up' | 'down') {
  const newSections = [...sections]

  const targetIndex =
    direction === 'up' ? index - 1 : index + 1

  if (targetIndex < 0 || targetIndex >= sections.length) return

  ;[newSections[index], newSections[targetIndex]] = [
    newSections[targetIndex],
    newSections[index]
  ]

  const updated = newSections.map((sec, i) => ({
    ...sec,
    order_index: i
  }))

  setSections(updated)
}


  async function updateCompany(field: string, value: any) {
    const { data } = await supabase
      .from('companies')
      .update({ [field]: value })
      .eq('id', company.id)
      .select()
      .single()

    setCompany(data)
  }

  

  async function updateSection(id: string, content: any) {
    await supabase
      .from('sections')
      .update({ content })
      .eq('id', id)
  }

function addSection(type: string) {
  const newSection = {
    id: `temp-${crypto.randomUUID()}`,
    type,
    content: { text: '' },
    order_index: sections.length,
    company_id: company.id
  }

  setSections([...sections, newSection])
}

function deleteSection(id: string) {
  setSections(sections.filter((s) => s.id !== id))
}

  if (loading) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Admin Panel</h1>

      {/* 🎨 BRAND SETTINGS */}
      <div className="mt-6">
        <h2 className="font-bold">Brand Settings</h2>

        <input
          placeholder="Logo URL"
          value={company?.logo_url || ''}
          onChange={(e) =>
            updateCompany('logo_url', e.target.value)
          }
          className="border p-2 w-full mt-2"
        />

        <input
          placeholder="Banner URL"
          value={company?.banner_url || ''}
          onChange={(e) =>
            updateCompany('banner_url', e.target.value)
          }
          className="border p-2 w-full mt-2"
        />

        <input
          placeholder="Primary Color"
          value={company?.primary_color || ''}
          onChange={(e) =>
            updateCompany('primary_color', e.target.value)
          }
          className="border p-2 w-full mt-2"
        />

        <input
          placeholder="Culture Video URL"
          value={company?.culture_video_url || ''}
          onChange={(e) =>
            updateCompany('culture_video_url', e.target.value)
          }
          className="border p-2 w-full mt-2"
        />
      </div>

      {/* 🧱 SECTIONS */}
      <div className="mt-6">
        <h2 className="font-bold">Sections</h2>

        <button
          onClick={() => addSection('about')}
          className="bg-blue-600 text-white px-3 py-1 mt-2"
        >
          Add Section
        </button>

        {sections.map((sec,index) => (
          <div key={sec.id} className="border p-3 mt-3 rounded">
           <input
  value={sec.type}
  onChange={(e) => {
    const updated = sections.map((s) =>
      s.id === sec.id
        ? { ...s, type: e.target.value }
        : s
    )
    setSections(updated)
  }}
  className="border p-2 w-full font-semibold"
/>

            <textarea
              value={sec.content?.text || ''}
              onChange={(e) => {
                const updated = sections.map((s) =>
                  s.id === sec.id
                    ? { ...s, content: { text: e.target.value } }
                    : s
                )

                setSections(updated)
              }}
              className="border p-2 w-full mt-2"
            />
             <div className="flex gap-2 mt-2">
  <button
    onClick={() => moveSection(index, 'up')}
    className="bg-gray-300 px-2"
  >
    ↑
  </button>

  <button
    onClick={() => moveSection(index, 'down')}
    className="bg-gray-300 px-2"
  >
    ↓
  </button>
</div>
            <button
              onClick={() => deleteSection(sec.id)}
              className="bg-red-600 text-white px-2 py-1 mt-2"
            >
              Delete
            </button>
        
          </div>
        ))}
        
        <button
  onClick={syncSections}
  className="bg-purple-600 text-white px-4 py-2 mt-4 rounded"
>
  Save All Changes
</button>
      </div>

      {/* 👀 LIVE PREVIEW */}
      <div className="mt-10">
        <h2 className="font-bold">Live Preview</h2>

        <iframe
          src={`/${slug}/careers?preview=true`}
          className="w-full h-[600px] border mt-3 rounded"
        />
      </div>

      {/* 🔗 SHARE LINK */}
      <p className="mt-6">
        Public Link:
        <a
          href={`/${slug}/careers`}
          className="text-blue-600 underline ml-2"
        >
          {typeof window !== 'undefined' &&
            `${window.location.origin}/${slug}/careers`}
        </a>
      </p>

      {/* 🚀 PUBLISH */}
      <button
        onClick={() =>
         {
          updateCompany('is_published', true);
          alert('Published!');
         }
        }
        className="bg-green-600 text-white px-4 py-2 mt-6 rounded"
      >
        Publish
      </button>
    </div>
  )
}