import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const emails = await prisma.email.createMany({
    data: [
      {
        subject: 'Urgent: Project Deadline Update',
        from: 'john.doe@company.com',
        date: new Date('2024-01-15'),
        status: 'PENDING',
        classification: 'URGENT',
        body: 'Hi team,\n\nI wanted to update you on the project deadline. Due to some unexpected technical challenges, we need to push the delivery date by one week. Please review your current tasks and let me know if this impacts your schedule.\n\nBest regards,\nJohn'
      },
      {
        subject: 'Meeting Request: Q1 Planning Session',
        from: 'sarah.johnson@company.com',
        date: new Date('2024-01-14'),
        status: 'PROCESSED',
        classification: 'MEETING',
        body: 'Hello everyone,\n\nI would like to schedule our Q1 planning session for next week. Please check your calendars and let me know your availability for Tuesday or Wednesday afternoon.\n\nWe will be discussing:\n- Q1 objectives\n- Resource allocation\n- Timeline planning\n\nThanks,\nSarah'
      },
      {
        subject: 'Invoice #INV-2024-001 - Payment Required',
        from: 'billing@vendor.com',
        date: new Date('2024-01-13'),
        status: 'REJECTED',
        classification: 'BILLING',
        body: 'Dear Customer,\n\nThis is a reminder that Invoice #INV-2024-001 for $2,500.00 is due for payment. The payment was due on January 10, 2024.\n\nPlease process the payment at your earliest convenience to avoid any service interruptions.\n\nPayment details:\n- Amount: $2,500.00\n- Due Date: January 10, 2024\n- Reference: INV-2024-001\n\nThank you,\nBilling Department'
      }
    ]
  })

  console.log(`Seeded ${emails.count} emails`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })