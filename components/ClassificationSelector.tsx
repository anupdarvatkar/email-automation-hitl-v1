'use client'

import { EmailClassification } from '@/lib/types'

interface ClassificationSelectorProps {
  currentClassification: EmailClassification
  onClassificationChange: (classification: EmailClassification) => void
}

const CLASSIFICATIONS: { value: EmailClassification; label: string; color: string }[] = [
  { value: 'new_booking_request', label: 'New Booking Request', color: 'text-green-600' },
  { value: 'booking_amendment', label: 'Booking Amendment', color: 'text-blue-600' },
  { value: 'booking_cancellation', label: 'Booking Cancellation', color: 'text-red-600' },
  { value: 'tracking_inquiry', label: 'Tracking Inquiry', color: 'text-yellow-600' },
  { value: 'unclassified', label: 'Unclassified', color: 'text-purple-600' },
]

export default function ClassificationSelector({ 
  currentClassification, 
  onClassificationChange 
}: ClassificationSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Email Classification
      </label>
      <select
        value={currentClassification}
        onChange={(e) => onClassificationChange(e.target.value as EmailClassification)}
        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
      >
        {CLASSIFICATIONS.map((classification) => (
          <option key={classification.value} value={classification.value}>
            {classification.label}
          </option>
        ))}
      </select>
    </div>
  )
}