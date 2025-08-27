import { Email, EmailClassification } from '@/lib/types'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import EmailDetailsClient from './EmailDetailsClient'
import BackToInboxButton from '@/components/BackToInboxButton'

async function getEmail(id: string): Promise<Email | null> {
  try {
    const email = await prisma.email.findUnique({
      where: { id }
    })

    if (!email) {
      return null
    }

    return {
      ...email,
      status: email.status.toLowerCase(),
      classification: email.classification.toLowerCase(),
      date: email.date.toISOString().split('T')[0]
    } as Email
  } catch (error) {
    console.error('Error fetching email:', error)
    return null
  }
}

interface EmailDetailsPageProps {
  params: {
    id: string
  }
}

export default async function EmailDetailsPage({ params }: EmailDetailsPageProps) {
  const email = await getEmail(params.id)
  
  if (!email) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <BackToInboxButton />
      </div>
      
      <EmailDetailsClient email={email} />
    </div>
  )
}