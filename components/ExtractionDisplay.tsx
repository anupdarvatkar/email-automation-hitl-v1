'use client'

import { useState, useEffect } from 'react'
import { ExtractionData } from '@/lib/extraction-types'

interface ExtractionDisplayProps {
  emailId: string
}

export default function ExtractionDisplay({ emailId }: ExtractionDisplayProps) {
  const [extractionData, setExtractionData] = useState<ExtractionData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchExtractionData()
  }, [emailId])

  const fetchExtractionData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/extraction/${emailId}`)
      if (response.ok) {
        const data = await response.json()
        setExtractionData(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching extraction data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    )
  }

  if (extractionData.length === 0) {
    return null
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-gray-600 mb-3">Previously Extracted:</p>
      <div className="space-y-2">
        {extractionData.map((item) => (
          <div key={item.fieldId} className="bg-gray-50 rounded p-2 border">
            <dt className="text-xs font-medium text-gray-500">
              {item.fieldLabel}
            </dt>
            <dd className="text-sm text-gray-900 break-words">{item.value}</dd>
          </div>
        ))}
      </div>
    </div>
  )
}