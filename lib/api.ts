export function getBaseUrl() {
  // For server-side requests in development
  if (process.env.NODE_ENV === 'development') {
    return process.env.NEXTAUTH_URL || 'http://localhost:3006'
  }
  
  // For production or when deployed
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  
  // Fallback
  return 'http://localhost:3006'
}