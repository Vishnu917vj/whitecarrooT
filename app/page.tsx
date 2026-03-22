'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* 🌟 NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">
          🚀 JobPortal
        </h1>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="text-gray-600 hover:text-black"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:opacity-90"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* 🎯 HERO SECTION */}
      <section className="text-center py-20 px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
          Find Your Dream Job 🚀
        </h2>

        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
          Discover opportunities from top companies, apply بسهولة,
          and take your career to the next level.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg font-medium hover:opacity-90"
          >
            Browse Jobs
          </Link>

          <Link
            href="/register"
            className="border px-6 py-3 rounded-xl text-lg font-medium hover:bg-gray-100"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* 💡 FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold text-center mb-10">
          Why Choose Us?
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-lg font-semibold">🔍 Smart Search</h4>
            <p className="text-gray-600 mt-2">
              Find jobs easily with filters like location, role, and type.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-lg font-semibold">⚡ Easy Apply</h4>
            <p className="text-gray-600 mt-2">
              Apply to jobs in seconds with a simple application flow.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
            <h4 className="text-lg font-semibold">🏢 Company Pages</h4>
            <p className="text-gray-600 mt-2">
              Explore companies, culture, and open roles in one place.
            </p>
          </div>

        </div>
      </section>

      {/* 🚀 CTA SECTION */}
      <section className="bg-blue-600 text-white py-16 text-center px-6">
        <h3 className="text-3xl font-bold">
          Ready to Start Your Career?
        </h3>

        <p className="mt-3 text-blue-100">
          Join now and explore thousands of job opportunities.
        </p>

        <Link
          href="/register"
          className="inline-block mt-6 bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:opacity-90"
        >
          Create Account
        </Link>
      </section>

      {/* 🦶 FOOTER */}
      <footer className="text-center text-gray-500 py-6">
        © {new Date().getFullYear()} JobPortal. All rights reserved.
      </footer>

    </div>
  )
}