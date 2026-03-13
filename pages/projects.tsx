import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function ProjectsPage() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to home page with projects tab
    router.replace('/?tab=projects')
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="text-white text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400 mx-auto mb-4"></div>
        <p>Redirecting to projects...</p>
      </div>
    </div>
  )
} 