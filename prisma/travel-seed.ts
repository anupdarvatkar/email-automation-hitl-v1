import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding travel/booking sample emails...')

  const emails = await prisma.email.createMany({
    data: [
      // NEW BOOKING REQUESTS
      {
        subject: 'Flight Booking Request - NYC to London',
        from: 'sarah.williams@company.com',
        date: new Date('2024-01-20'),
        status: 'PENDING',
        classification: 'NEW_BOOKING_REQUEST',
        body: 'Hello,\n\nI need to book a flight for a business trip:\n\nFrom: New York City (JFK/LGA/EWR)\nTo: London Heathrow (LHR)\nDeparture: March 15, 2024\nReturn: March 22, 2024\nClass: Business\nPassenger: Sarah Williams\n\nPreferences:\n- Morning departure preferred\n- Aisle seat\n- Vegetarian meal\n- Direct flights if possible\n\nPlease provide options and pricing.\n\nBest regards,\nSarah Williams'
      },
      {
        subject: 'Hotel Reservation - 5-Day Business Trip to Tokyo',
        from: 'michael.chen@techcorp.com',
        date: new Date('2024-01-19'),
        status: 'PENDING',
        classification: 'NEW_BOOKING_REQUEST',
        body: 'Dear Travel Team,\n\nI require hotel accommodation for an upcoming business trip to Tokyo:\n\nDates: April 8-13, 2024 (5 nights)\nGuest: Michael Chen\nBudget: Up to $300/night\nLocation: Near Shibuya or Shinjuku stations\n\nRequirements:\n- Business center access\n- Gym facilities\n- English-speaking staff\n- Room with desk/workspace\n- Wi-Fi included\n\nPlease send me 3-4 hotel options with rates and amenities.\n\nThanks,\nMichael Chen'
      },
      {
        subject: 'Car Rental Request - San Francisco Airport',
        from: 'jennifer.lopez@marketing.com',
        date: new Date('2024-01-18'),
        status: 'PROCESSED',
        classification: 'NEW_BOOKING_REQUEST',
        body: 'Hi,\n\nI need to arrange a car rental for my upcoming conference trip:\n\nPickup: San Francisco International Airport (SFO)\nDate: February 25, 2024 at 2:00 PM\nReturn: February 28, 2024 at 10:00 AM\nDriver: Jennifer Lopez (32 years old)\n\nPreferences:\n- Mid-size sedan or compact SUV\n- Automatic transmission\n- GPS navigation system\n- Full insurance coverage\n\nPlease provide available options and total cost including all fees.\n\nBest,\nJennifer Lopez'
      },
      {
        subject: 'Complete Travel Package - European Business Tour',
        from: 'david.parker@consulting.com',
        date: new Date('2024-01-17'),
        status: 'PENDING',
        classification: 'NEW_BOOKING_REQUEST',
        body: 'Hello Travel Department,\n\nI need a complete travel package for a multi-city European business tour:\n\nTraveler: David Parker\nDuration: 14 days (May 5-19, 2024)\nCities: London → Paris → Berlin → Amsterdam → London\n\nRequirements:\n- Flights between all cities\n- 4-star business hotels in city centers\n- Airport transfers\n- Travel insurance\n- Flexible booking (changes allowed)\n\nMeetings scheduled:\n- London: May 6-8\n- Paris: May 9-11  \n- Berlin: May 12-14\n- Amsterdam: May 15-17\n\nPlease provide a comprehensive quote with itinerary.\n\nRegards,\nDavid Parker'
      },

      // BOOKING AMENDMENTS
      {
        subject: 'Flight Date Change Request - Booking #TRV-2024-0847',
        from: 'lisa.martin@finance.com',
        date: new Date('2024-01-16'),
        status: 'PENDING',
        classification: 'BOOKING_AMENDMENT',
        body: 'Dear Support Team,\n\nI need to change my flight dates due to a schedule conflict:\n\nCurrent Booking: TRV-2024-0847\nOriginal Flight: January 25, 2024 - Chicago to Denver\nNew Requested Date: January 28, 2024\n\nSame route and time preference if possible. Please let me know:\n- Change fee (if any)\n- Fare difference\n- New flight options for January 28\n\nUrgent request as I need to confirm by end of week.\n\nThank you,\nLisa Martin'
      },
      {
        subject: 'Hotel Room Upgrade Request - Booking #HTL-9823',
        from: 'robert.johnson@sales.com',
        date: new Date('2024-01-15'),
        status: 'PROCESSED',
        classification: 'BOOKING_AMENDMENT',
        body: 'Hello,\n\nI would like to request a room upgrade for my upcoming stay:\n\nBooking Reference: HTL-9823\nHotel: Grand Plaza Downtown\nDates: February 10-14, 2024\nCurrent Room: Standard King Room\nRequested: Executive Suite or Club Level\n\nReason: Important client meetings will be held in the room.\n\nPlease advise:\n- Upgrade availability\n- Additional cost\n- Included amenities\n\nI am willing to pay extra for the upgrade.\n\nBest regards,\nRobert Johnson'
      },
      {
        subject: 'Passenger Name Correction - Booking #FL-8847',
        from: 'amanda.clark@hr.com',
        date: new Date('2024-01-14'),
        status: 'PROCESSED',
        classification: 'BOOKING_AMENDMENT',
        body: 'Dear Booking Team,\n\nI need to correct a passenger name on a flight booking:\n\nBooking Reference: FL-8847\nFlight: March 5, 2024 - Boston to Seattle\n\nIncorrect Name: Amanda Clark\nCorrect Name: Amanda Clarke (with an "e")\n\nThis matches my passport exactly. I noticed the error after receiving the confirmation.\n\nDocuments available:\n- Passport copy\n- Drivers license\n- Booking confirmation\n\nPlease process this correction urgently to avoid issues at check-in.\n\nThanks,\nAmanda Clarke'
      },

      // BOOKING CANCELLATIONS  
      {
        subject: 'Trip Cancellation - Family Emergency',
        from: 'thomas.brown@engineering.com',
        date: new Date('2024-01-13'),
        status: 'PENDING',
        classification: 'BOOKING_CANCELLATION',
        body: 'Dear Travel Support,\n\nI need to cancel my upcoming business trip due to a family emergency:\n\nBooking Details:\n- Booking Reference: TRP-2024-1156\n- Trip: Seattle to Miami\n- Dates: February 1-5, 2024\n- Includes: Flight + Hotel + Car rental\n\nReason: Family medical emergency requiring immediate attention.\n\nPlease advise:\n- Cancellation policy and fees\n- Refund amount and timeline\n- Required documentation\n\nThis is an urgent situation. Please process as soon as possible.\n\nThank you for your understanding,\nThomas Brown'
      },
      {
        subject: 'Conference Cancelled - Need Full Refund',
        from: 'maria.garcia@research.com',
        date: new Date('2024-01-12'),
        status: 'PROCESSED',
        classification: 'BOOKING_CANCELLATION',
        body: 'Hello,\n\nThe conference I was supposed to attend has been cancelled by the organizers:\n\nBooking: CNF-2024-0445\nOriginal Trip: Austin, TX Tech Conference\nDates: March 12-15, 2024\nConference: TechInnovate 2024 (officially cancelled)\n\nSince the event is cancelled (not my choice), I believe this qualifies for a full refund under your policy.\n\nAttached:\n- Conference cancellation notice\n- Original booking confirmation\n- Proof of payment\n\nPlease process the full refund and confirm the timeline.\n\nBest regards,\nMaria Garcia'
      },

      // TRACKING INQUIRIES
      {
        subject: 'Booking Confirmation Status - Payment Made 3 Days Ago',
        from: 'kevin.wilson@startup.com',
        date: new Date('2024-01-11'),
        status: 'PENDING',
        classification: 'TRACKING_INQUIRY',
        body: 'Hi Support Team,\n\nI made a payment for a business trip booking 3 days ago but haven\'t received confirmation:\n\nPayment Details:\n- Amount: $2,847.50\n- Date: January 8, 2024\n- Credit Card ending in: 4521\n- Trip: San Diego to New York\n- Dates: February 20-24, 2024\n\nConcerns:\n- No booking confirmation email received\n- Payment charged to card but no itinerary\n- Need confirmation for expense reporting\n\nCan you please:\n1. Confirm booking status\n2. Send itinerary details\n3. Provide booking reference number\n\nThanks,\nKevin Wilson'
      },
      {
        subject: 'Travel Itinerary Request - Departing Tomorrow',
        from: 'susan.davis@operations.com',
        date: new Date('2024-01-10'),
        status: 'PENDING',
        classification: 'TRACKING_INQUIRY',
        body: 'Dear Team,\n\nI\'m departing tomorrow for my business trip but need the complete itinerary:\n\nBooking Reference: ITN-2024-0289\nTrip: Portland to Chicago\nDeparture: January 11, 2024 (TOMORROW)\n\nI need:\n- Flight details with gate/terminal info\n- Hotel address and check-in details\n- Car rental pickup location\n- Contact numbers for all services\n- Confirmation numbers for each booking\n\nThis is urgent as I leave early morning. Please send complete details ASAP.\n\nThanks,\nSusan Davis'
      },
      {
        subject: 'Expense Report Documentation Request',
        from: 'james.taylor@accounting.com',
        date: new Date('2024-01-09'),
        status: 'PROCESSED',
        classification: 'TRACKING_INQUIRY',
        body: 'Hello,\n\nI need detailed receipts for my recent business trip for expense reporting:\n\nTrip Completed: December 15-18, 2023\nBooking Reference: EXP-2023-1847\nDestination: Las Vegas Business Conference\n\nRequired Documents:\n- Itemized flight receipt\n- Hotel folio with daily breakdown\n- Car rental final receipt\n- Any service fees or taxes breakdown\n\nAccounting needs these by January 15, 2024 for year-end processing.\n\nPlease email all documents in PDF format.\n\nThanks,\nJames Taylor\nAccounting Department'
      }
    ]
  })

  console.log(`Seeded ${emails.count} travel/booking emails`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })