import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-blue-900 mb-4">
        RYLA Next
      </h1>
      <p className="text-xl text-gray-600 mb-2">What happens after RYLA?</p>
      <p className="text-lg font-medium text-blue-700 mb-8">
        PE Victor Ojelabi’s Watch
      </p>
      <p className="max-w-md text-gray-600 mb-10">
        Mentorship • Skills • Opportunities • Impact
      </p>
      <Link
        href="/login"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg text-lg transition"
      >
        Join the Watch
      </Link>
      <p className="mt-16 text-sm text-gray-400">
        Technology & Development Partner: Iretura
      </p>
    </div>
  )
}
