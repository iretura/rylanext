import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Welcome to RYLA Next
      </h1>
      <p className="text-gray-600 mb-8">
        PE Victor Ojelabi’s Watch
      </p>

      <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
        <h2 className="text-lg font-semibold mb-2">Your Dashboard</h2>
        <p className="text-gray-600">
          Logged in as: <strong>{user?.email}</strong>
        </p>
        <p className="text-sm text-gray-500 mt-4">
          This is the starting point. Next we will add your Development Profile, Sessions, Opportunities and more.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-blue-800">Upcoming Sessions</h3>
          <p className="text-sm text-gray-500 mt-2">No sessions yet</p>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-blue-800">Opportunities</h3>
          <p className="text-sm text-gray-500 mt-2">Coming soon</p>
        </div>
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-blue-800">Your Progress</h3>
          <p className="text-sm text-gray-500 mt-2">Profile not completed</p>
        </div>
      </div>
    </div>
  )
}
