export type EmailClassification = 'new_booking_request' | 'booking_amendment' | 'booking_cancellation' | 'tracking_inquiry' | 'unclassified'

export interface Email {
  id: string
  subject: string
  from: string
  date: string
  status: 'pending' | 'processed' | 'rejected'
  classification: EmailClassification
  body: string
  createdAt?: string
  updatedAt?: string
}