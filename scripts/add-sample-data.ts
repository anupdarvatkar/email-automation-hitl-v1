import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function addSampleEmails() {
  console.log('Adding more sample emails...')

  const sampleEmails = [
    {
      subject: 'Security Alert: Unusual Login Activity',
      from: 'security@company.com',
      date: new Date('2024-01-16'),
      status: 'PENDING',
      classification: 'URGENT',
      body: 'Dear User,\n\nWe detected unusual login activity on your account from a new device. If this was you, please ignore this message. If not, please change your password immediately and contact support.\n\nTime: January 16, 2024 10:30 AM\nLocation: San Francisco, CA\nDevice: iPhone 13 Pro\n\nBest regards,\nSecurity Team'
    },
    {
      subject: 'Weekly Team Standup - Thursday 2PM',
      from: 'manager@company.com',
      date: new Date('2024-01-15'),
      status: 'PROCESSED',
      classification: 'MEETING',
      body: 'Hi Team,\n\nReminder for our weekly standup meeting this Thursday at 2 PM in Conference Room B.\n\nAgenda:\n- Sprint review\n- Blockers and challenges\n- Next week planning\n- Demo prep\n\nPlease come prepared with your updates.\n\nThanks,\nAlex'
    },
    {
      subject: 'Invoice Paid - Thank You',
      from: 'accounting@vendor.com',
      date: new Date('2024-01-14'),
      status: 'PROCESSED',
      classification: 'BILLING',
      body: 'Dear Customer,\n\nThank you for your payment of $1,250.00 received on January 14, 2024.\n\nPayment Details:\n- Invoice: INV-2024-002\n- Amount: $1,250.00\n- Method: Bank Transfer\n- Transaction ID: TXN-789456123\n\nYour account is now up to date.\n\nBest regards,\nAccounting Department'
    },
    {
      subject: 'Welcome to Our Newsletter!',
      from: 'newsletter@marketing.com',
      date: new Date('2024-01-13'),
      status: 'PENDING',
      classification: 'GENERAL',
      body: 'Hi there!\n\nWelcome to our weekly newsletter! We\'re excited to have you on board.\n\nThis Week\'s Highlights:\n- Product updates and new features\n- Industry insights and trends\n- Exclusive offers for subscribers\n\nYou can unsubscribe at any time by clicking the link at the bottom of our emails.\n\nBest regards,\nMarketing Team'
    },
    {
      subject: 'URGENT: Your Account Will Be Suspended!',
      from: 'noreply@suspicious-email.com',
      date: new Date('2024-01-12'),
      status: 'REJECTED',
      classification: 'SPAM',
      body: 'URGENT ACTION REQUIRED!!!\n\nYour account will be suspended in 24 hours unless you verify your information immediately.\n\nClick here to verify: http://suspicious-link.com\n\nProvide your username, password, and credit card details to maintain access.\n\nThis is not a legitimate email - please do not click any links or provide personal information.'
    },
    {
      subject: 'Code Review Request - Feature Branch',
      from: 'developer@company.com',
      date: new Date('2024-01-11'),
      status: 'PENDING',
      classification: 'GENERAL',
      body: 'Hey team,\n\nI\'ve completed the user authentication feature and would appreciate a code review before merging to main.\n\nPull Request: #156\nBranch: feature/user-auth\nFiles changed: 12\nLines added: +340, -85\n\nKey changes:\n- JWT token implementation\n- Password hashing with bcrypt\n- Login/logout endpoints\n- User session management\n\nPlease review when you get a chance. Thanks!\n\nJordan'
    },
    {
      subject: 'Quarterly Business Review - Q1 2024',
      from: 'ceo@company.com',
      date: new Date('2024-01-10'),
      status: 'PROCESSED',
      classification: 'MEETING',
      body: 'Dear Team Leaders,\n\nI\'m scheduling our Quarterly Business Review for Q1 2024. Please block your calendars for Friday, February 2nd, 9 AM - 12 PM.\n\nLocation: Main Conference Room\nFormat: In-person with remote option available\n\nPlease prepare:\n- Q1 goals and progress reports\n- Key metrics and KPIs\n- Resource requirements for Q2\n- Risk assessment and mitigation plans\n\nLunch will be provided.\n\nBest regards,\nCEO'
    },
    {
      subject: 'Server Maintenance Scheduled',
      from: 'it@company.com',
      date: new Date('2024-01-09'),
      status: 'PROCESSED',
      classification: 'URGENT',
      body: 'All Team,\n\nWe have scheduled server maintenance for this Saturday, January 13th from 2 AM - 6 AM PST.\n\nExpected Impact:\n- Application downtime: 4 hours\n- Database read-only mode: 1 hour\n- Email services: Minimal disruption\n\nWhat we\'re doing:\n- Security updates and patches\n- Database optimization\n- Storage capacity expansion\n- Performance improvements\n\nWe apologize for any inconvenience.\n\nIT Support Team'
    }
  ]

  for (const emailData of sampleEmails) {
    await prisma.email.create({
      data: emailData
    })
  }

  console.log(`Added ${sampleEmails.length} sample emails to database`)
}

addSampleEmails()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })