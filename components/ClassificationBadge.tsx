import { EmailClassification } from '@/lib/types'

interface ClassificationBadgeProps {
  classification: EmailClassification
}

export default function ClassificationBadge({ classification }: ClassificationBadgeProps) {
  const getClassificationStyle = (classification: EmailClassification) => {
    switch (classification) {
      case 'new_booking_request':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'booking_amendment':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'booking_cancellation':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'tracking_inquiry':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'unclassified':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getClassificationLabel = (classification: EmailClassification) => {
    switch (classification) {
      case 'new_booking_request':
        return 'New Booking Request'
      case 'booking_amendment':
        return 'Booking Amendment'
      case 'booking_cancellation':
        return 'Booking Cancellation'
      case 'tracking_inquiry':
        return 'Tracking Inquiry'
      case 'unclassified':
        return 'Unclassified'
      default:
        return 'Unknown'
    }
  }

  return (
    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getClassificationStyle(classification)}`}>
      {getClassificationLabel(classification)}
    </span>
  )
}