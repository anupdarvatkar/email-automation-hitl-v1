import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const emails = await prisma.email.findMany({
      orderBy: { date: 'desc' }
    })

    const transformedEmails = emails.map(email => ({
      ...email,
      status: email.status.toLowerCase(),
      classification: email.classification.toLowerCase(),
      date: email.date.toISOString().split('T')[0]
    }))

    return NextResponse.json(transformedEmails, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    })
  } catch (error) {
    console.error('Error fetching emails:', error)
    return NextResponse.json({ error: 'Failed to fetch emails' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { subject, from, body: emailBody, status, classification } = body

    const email = await prisma.email.create({
      data: {
        subject,
        from,
        body: emailBody,
        date: new Date(),
        status: status?.toUpperCase() || 'PENDING',
        classification: classification?.toUpperCase() || 'UNCLASSIFIED'
      }
    })

    const transformedEmail = {
      ...email,
      status: email.status.toLowerCase(),
      classification: email.classification.toLowerCase(),
      date: email.date.toISOString().split('T')[0]
    }

    return NextResponse.json(transformedEmail, { status: 201 })
  } catch (error) {
    console.error('Error creating email:', error)
    return NextResponse.json({ error: 'Failed to create email' }, { status: 500 })
  }
}