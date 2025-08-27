import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding extraction field configurations...')

  // New Booking Request fields
  await prisma.extractionField.createMany({
    data: [
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'customer_name',
        fieldLabel: 'Customer Name',
        fieldType: 'TEXT',
        isRequired: true,
        placeholder: 'Enter full customer name',
        displayOrder: 1
      },
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'destination',
        fieldLabel: 'Destination',
        fieldType: 'TEXT',
        isRequired: true,
        placeholder: 'Enter destination city/location',
        displayOrder: 2
      },
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'travel_dates',
        fieldLabel: 'Travel Dates',
        fieldType: 'TEXT',
        isRequired: true,
        placeholder: 'e.g., March 15-22, 2024',
        displayOrder: 3
      },
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'budget',
        fieldLabel: 'Budget',
        fieldType: 'TEXT',
        isRequired: false,
        placeholder: 'Enter budget amount',
        displayOrder: 4
      },
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'booking_type',
        fieldLabel: 'Booking Type',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Flight', 'Hotel', 'Car Rental', 'Travel Package']),
        displayOrder: 5
      },
      {
        classification: 'NEW_BOOKING_REQUEST',
        fieldName: 'special_requirements',
        fieldLabel: 'Special Requirements',
        fieldType: 'TEXTAREA',
        isRequired: false,
        placeholder: 'Any special requirements or preferences',
        displayOrder: 6
      }
    ]
  })

  // Booking Amendment fields
  await prisma.extractionField.createMany({
    data: [
      {
        classification: 'BOOKING_AMENDMENT',
        fieldName: 'booking_number',
        fieldLabel: 'Booking Number',
        fieldType: 'TEXT',
        isRequired: true,
        placeholder: 'Enter booking reference number',
        displayOrder: 1
      },
      {
        classification: 'BOOKING_AMENDMENT',
        fieldName: 'amendment_type',
        fieldLabel: 'Amendment Type',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Date Change', 'Name Correction', 'Room Upgrade', 'Seat Change', 'Other']),
        displayOrder: 2
      },
      {
        classification: 'BOOKING_AMENDMENT',
        fieldName: 'current_details',
        fieldLabel: 'Current Details',
        fieldType: 'TEXTAREA',
        isRequired: true,
        placeholder: 'Describe current booking details',
        displayOrder: 3
      },
      {
        classification: 'BOOKING_AMENDMENT',
        fieldName: 'requested_changes',
        fieldLabel: 'Requested Changes',
        fieldType: 'TEXTAREA',
        isRequired: true,
        placeholder: 'Describe requested changes',
        displayOrder: 4
      },
      {
        classification: 'BOOKING_AMENDMENT',
        fieldName: 'urgency_level',
        fieldLabel: 'Urgency Level',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Low', 'Medium', 'High', 'Critical']),
        displayOrder: 5
      }
    ]
  })

  // Booking Cancellation fields
  await prisma.extractionField.createMany({
    data: [
      {
        classification: 'BOOKING_CANCELLATION',
        fieldName: 'booking_number',
        fieldLabel: 'Booking Number',
        fieldType: 'TEXT',
        isRequired: true,
        placeholder: 'Enter booking reference number',
        displayOrder: 1
      },
      {
        classification: 'BOOKING_CANCELLATION',
        fieldName: 'cancellation_reason',
        fieldLabel: 'Cancellation Reason',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Emergency', 'Schedule Change', 'Event Cancelled', 'Medical', 'Personal', 'Other']),
        displayOrder: 2
      },
      {
        classification: 'BOOKING_CANCELLATION',
        fieldName: 'cancellation_details',
        fieldLabel: 'Cancellation Details',
        fieldType: 'TEXTAREA',
        isRequired: false,
        placeholder: 'Additional details about the cancellation',
        displayOrder: 3
      },
      {
        classification: 'BOOKING_CANCELLATION',
        fieldName: 'refund_required',
        fieldLabel: 'Refund Required',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Yes - Full Refund', 'Yes - Partial Refund', 'No - Credit Only', 'No - Forfeit']),
        displayOrder: 4
      },
      {
        classification: 'BOOKING_CANCELLATION',
        fieldName: 'customer_contact',
        fieldLabel: 'Customer Contact',
        fieldType: 'EMAIL',
        isRequired: true,
        placeholder: 'Enter customer email address',
        displayOrder: 5
      }
    ]
  })

  // Tracking Inquiry fields
  await prisma.extractionField.createMany({
    data: [
      {
        classification: 'TRACKING_INQUIRY',
        fieldName: 'booking_number',
        fieldLabel: 'Booking Number',
        fieldType: 'TEXT',
        isRequired: false,
        placeholder: 'Enter booking reference if available',
        displayOrder: 1
      },
      {
        classification: 'TRACKING_INQUIRY',
        fieldName: 'inquiry_type',
        fieldLabel: 'Inquiry Type',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Booking Status', 'Payment Confirmation', 'Itinerary Request', 'Documentation', 'General Inquiry']),
        displayOrder: 2
      },
      {
        classification: 'TRACKING_INQUIRY',
        fieldName: 'customer_email',
        fieldLabel: 'Customer Email',
        fieldType: 'EMAIL',
        isRequired: true,
        placeholder: 'Enter customer email address',
        displayOrder: 3
      },
      {
        classification: 'TRACKING_INQUIRY',
        fieldName: 'urgency_level',
        fieldLabel: 'Urgency Level',
        fieldType: 'SELECT',
        isRequired: true,
        options: JSON.stringify(['Low', 'Medium', 'High', 'Critical']),
        displayOrder: 4
      },
      {
        classification: 'TRACKING_INQUIRY',
        fieldName: 'inquiry_details',
        fieldLabel: 'Inquiry Details',
        fieldType: 'TEXTAREA',
        isRequired: true,
        placeholder: 'Describe the inquiry in detail',
        displayOrder: 5
      }
    ]
  })

  const fieldCount = await prisma.extractionField.count()
  console.log(`Seeded ${fieldCount} extraction field configurations`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })