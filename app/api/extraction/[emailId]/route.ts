import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { emailId: string } }
) {
  try {
    const extraction = await prisma.emailExtraction.findFirst({
      where: { emailId: params.emailId },
      include: {
        data: {
          include: {
            field: true
          }
        }
      }
    })

    if (!extraction) {
      return NextResponse.json({ data: [] })
    }

    const transformedData = extraction.data.map(item => ({
      fieldId: item.field.id,
      fieldName: item.field.fieldName,
      fieldLabel: item.field.fieldLabel,
      value: item.value
    }))

    return NextResponse.json({ 
      id: extraction.id,
      data: transformedData 
    })
  } catch (error) {
    console.error('Error fetching extraction data:', error)
    return NextResponse.json({ error: 'Failed to fetch extraction data' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { emailId: string } }
) {
  try {
    const body = await request.json()
    const { extractedData } = body // Array of { fieldId, value }

    // Start transaction
    const result = await prisma.$transaction(async (tx) => {
      // Delete existing extraction data for this email
      await tx.emailExtraction.deleteMany({
        where: { emailId: params.emailId }
      })

      // Create new extraction record
      const extraction = await tx.emailExtraction.create({
        data: { emailId: params.emailId }
      })

      // Create extraction data records
      const extractionDataRecords = extractedData
        .filter((item: any) => item.value && item.value.trim()) // Only save non-empty values
        .map((item: any) => ({
          emailExtractionId: extraction.id,
          extractionFieldId: item.fieldId,
          value: item.value
        }))

      if (extractionDataRecords.length > 0) {
        await tx.emailExtractionData.createMany({
          data: extractionDataRecords
        })
      }

      return extraction
    })

    return NextResponse.json({ 
      success: true, 
      extractionId: result.id,
      message: 'Extraction data saved successfully' 
    })
  } catch (error) {
    console.error('Error saving extraction data:', error)
    return NextResponse.json({ error: 'Failed to save extraction data' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { emailId: string } }
) {
  try {
    const body = await request.json()
    const { extractedData } = body

    // Find existing extraction
    let extraction = await prisma.emailExtraction.findFirst({
      where: { emailId: params.emailId }
    })

    const result = await prisma.$transaction(async (tx) => {
      if (!extraction) {
        extraction = await tx.emailExtraction.create({
          data: { emailId: params.emailId }
        })
      }

      // Delete existing extraction data
      await tx.emailExtractionData.deleteMany({
        where: { emailExtractionId: extraction.id }
      })

      // Create new extraction data records
      const extractionDataRecords = extractedData
        .filter((item: any) => item.value && item.value.trim())
        .map((item: any) => ({
          emailExtractionId: extraction.id,
          extractionFieldId: item.fieldId,
          value: item.value
        }))

      if (extractionDataRecords.length > 0) {
        await tx.emailExtractionData.createMany({
          data: extractionDataRecords
        })
      }

      return extraction
    })

    return NextResponse.json({ 
      success: true, 
      extractionId: result.id,
      message: 'Extraction data updated successfully' 
    })
  } catch (error) {
    console.error('Error updating extraction data:', error)
    return NextResponse.json({ error: 'Failed to update extraction data' }, { status: 500 })
  }
}