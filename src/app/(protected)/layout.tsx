import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/home" className="text-xl font-bold text-blue-900">
              RYLA Next
            </Link>
            <div className="hidden sm:flex gap-4 text-sm">
              <Link href="/home" className="text-gray-600 hover:text-blue-600">Home</Link>
              <Link href="/opportunities" className="text-gray-600 hover:text-blue-600">Opportunities</Link>
              <Link href="/sessions" className="text-gray-600 hover:text-blue-600">Sessions</Link>
              <Link href="/profile" className="text-gray-600 hover:text-blue-600">Profile</Link>
            </div>
          </div>
          <form action="/auth/signout" method="post">
            <button className="text-sm text-red-600 hover:underline">
              Sign out
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
