import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { classification: string } }
) {
  try {
    const classification = params.classification.toUpperCase()
    
    const fields = await prisma.extractionField.findMany({
      where: { classification: classification as any },
      orderBy: { displayOrder: 'asc' }
    })

    const transformedFields = fields.map(field => ({
      ...field,
      classification: field.classification.toLowerCase(),
      fieldType: field.fieldType.toLowerCase(),
      options: field.options ? JSON.parse(field.options) : null
    }))

    return NextResponse.json(transformedFields)
  } catch (error) {
    console.error('Error fetching extraction fields:', error)
    return NextResponse.json({ error: 'Failed to fetch extraction fields' }, { status: 500 })
  }
}