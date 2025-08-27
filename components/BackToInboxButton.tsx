'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function BackToInboxButton() {
  const router = useRouter()

  const handleBackClick = (e: React.MouseEvent) => {
    e.preventDefault()
    router.push('/inbox')
    router.refresh()
  }

  return (
    <Link 
      href="/inbox"
      onClick={handleBackClick}
      className="text-blue-600 hover:text-blue-900"
    >
      ← Back to Inbox
    </Link>
  )
}