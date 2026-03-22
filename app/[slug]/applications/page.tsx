import { supabase } from '../../lib/supabase'

export default async function ApplicationsPage({ params }: any) {
  const { data: company } = await supabase
    .from('companies')
    .select('*')
    .eq('slug', params.slug)
    .single()

  const { data: jobs } = await supabase
    .from('jobs')
    .select('id, title')
    .eq('company_id', company.id)

  const jobIds = jobs?.map(j => j.id)

  const { data: applications } = await supabase
    .from('applications')
    .select('*')
    .in('job_id', jobIds?jobIds:[])

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold text-black">Applications</h1>

      {applications?.map((app: any) => (
        <div key={app.id} className="border p-3 mt-2 bg-white">
          <p><b>{app.name}</b> ({app.email})</p>
          <p>{app.cover_letter}</p>
        </div>
      ))}
    </div>
  )
}