import Link from 'next/link'
import InboxTable from '@/components/InboxTable'

export default function InboxPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Email Inbox</h1>
      
      <InboxTable />
      
      <div className="mt-6">
        <Link 
          href="/"
          className="text-blue-600 hover:text-blue-900"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}