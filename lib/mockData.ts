export type EmailClassification = 'urgent' | 'meeting' | 'billing' | 'general' | 'spam' | 'unclassified'

export interface Email {
  id: string
  subject: string
  from: string
  date: string
  status: 'pending' | 'processed' | 'rejected'
  classification: EmailClassification
  body: string
}

export const mockEmails: Email[] = [
  {
    id: '1',
    subject: 'Urgent: Project Deadline Update',
    from: 'john.doe@company.com',
    date: '2024-01-15',
    status: 'pending',
    classification: 'urgent',
    body: 'Hi team,\n\nI wanted to update you on the project deadline. Due to some unexpected technical challenges, we need to push the delivery date by one week. Please review your current tasks and let me know if this impacts your schedule.\n\nBest regards,\nJohn'
  },
  {
    id: '2',
    subject: 'Meeting Request: Q1 Planning Session',
    from: 'sarah.johnson@company.com',
    date: '2024-01-14',
    status: 'processed',
    classification: 'meeting',
    body: 'Hello everyone,\n\nI would like to schedule our Q1 planning session for next week. Please check your calendars and let me know your availability for Tuesday or Wednesday afternoon.\n\nWe will be discussing:\n- Q1 objectives\n- Resource allocation\n- Timeline planning\n\nThanks,\nSarah'
  },
  {
    id: '3',
    subject: 'Invoice #INV-2024-001 - Payment Required',
    from: 'billing@vendor.com',
    date: '2024-01-13',
    status: 'rejected',
    classification: 'billing',
    body: 'Dear Customer,\n\nThis is a reminder that Invoice #INV-2024-001 for $2,500.00 is due for payment. The payment was due on January 10, 2024.\n\nPlease process the payment at your earliest convenience to avoid any service interruptions.\n\nPayment details:\n- Amount: $2,500.00\n- Due Date: January 10, 2024\n- Reference: INV-2024-001\n\nThank you,\nBilling Department'
  }
]