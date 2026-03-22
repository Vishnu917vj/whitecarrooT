import { supabase } from '../../lib/supabase'

export default async function CareersPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ preview?: string }>
}) {
  // ✅ unwrap both
  const { slug } = await params
  const { preview } = await searchParams

  const isPreview = preview === 'true'

  const { data: company } = await supabase
    .from('companies')
    .select('*')
    .eq('slug', slug) // ✅ FIXED
    .single()

  if (!company) return <div>Company not found</div>

  // 🚨 Block if not published (unless preview)
  if (!company.is_published && !isPreview) {
    return <div className="p-6">Page not published yet</div>
  }

  const { data: sections } = await supabase
    .from('sections')
    .select('*')
    .eq('company_id', company.id)
    .order('order_index')

  const { data: jobs } = await supabase
    .from('jobs')
    .select('*')
    .eq('company_id', company.id)

  return (
  <div className="min-h-screen bg-gray-50">

    {/* 🎨 HERO BANNER */}
    <div className="relative h-[300px] w-full">
      {company.banner_url && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${company.banner_url})` }}
        />
      )}

      {/* overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* content */}
      <div className="relative z-10 flex items-center h-full max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4">
          {company.logo_url && (
            <img
              src={company.logo_url}
              className="w-20 h-20 rounded-xl border bg-white"
            />
          )}
          <div>
            <h1 className="text-4xl font-bold text-black">
              {company.name}
            </h1>
            <p className="text-black-200 mt-1">
              Join our team & build the future 🚀
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* MAIN CONTENT */}
    <div className="max-w-6xl mx-auto px-6 py-10">

      {/* 🎥 CULTURE VIDEO */}
      {company.culture_video_url && (
        <div className="mb-10">
          <div className="rounded-2xl overflow-hidden shadow">
            <iframe
              src={company.culture_video_url}
              className="w-full h-[400px]"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* 🧱 SECTIONS */}
      <div className="space-y-8">
        {sections?.map((sec: any) => (
          <div
            key={sec.id}
            className="bg-white p-6 rounded-2xl shadow-sm border"
          >
            <h2 className="text-2xl text-black font-semibold mb-3 capitalize">
              {sec.type}
            </h2>

            <p className="text-black-600 text-black leading-relaxed">
              {sec.content?.text}
            </p>
          </div>
        ))}
      </div>

      {/* 💼 JOBS */}
      <div className="mt-14">
        <h2 className="text-3xl text-black font-bold mb-6">
          Open Roles
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {jobs?.map((job: any) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl text-black font-semibold">
                {job.title}
              </h3>

              <p className="text-black-500 text-black mt-1">
                {job.location} • {job.job_type}
              </p>

              <a
                href={`/${slug}/jobs/${job.id}/apply`}
                className="inline-block mt-4 px-5 py-2 text-black rounded-lg font-medium"
                style={{
                  backgroundColor:
                    company.primary_color || '#2563eb'
                }}
              >
                Apply →
              </a>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
)
}