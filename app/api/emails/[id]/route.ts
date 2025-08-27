import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const email = await prisma.email.findUnique({
      where: { id: params.id }
    })

    if (!email) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 })
    }

    const transformedEmail = {
      ...email,
      status: email.status.toLowerCase(),
      classification: email.classification.toLowerCase(),
      date: email.date.toISOString().split('T')[0]
    }

    return NextResponse.json(transformedEmail)
  } catch (error) {
    console.error('Error fetching email:', error)
    return NextResponse.json({ error: 'Failed to fetch email' }, { status: 500 })
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const updates: any = {}

    if (body.status) updates.status = body.status.toUpperCase()
    if (body.classification) updates.classification = body.classification.toUpperCase()
    if (body.subject) updates.subject = body.subject
    if (body.from) updates.from = body.from
    if (body.body) updates.body = body.body

    const email = await prisma.email.update({
      where: { id: params.id },
      data: updates
    })

    const transformedEmail = {
      ...email,
      status: email.status.toLowerCase(),
      classification: email.classification.toLowerCase(),
      date: email.date.toISOString().split('T')[0]
    }

    return NextResponse.json(transformedEmail)
  } catch (error) {
    console.error('Error updating email:', error)
    return NextResponse.json({ error: 'Failed to update email' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.email.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Email deleted successfully' })
  } catch (error) {
    console.error('Error deleting email:', error)
    return NextResponse.json({ error: 'Failed to delete email' }, { status: 500 })
  }
}