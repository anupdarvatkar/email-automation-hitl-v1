export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center">Email Automation HITL</h1>
        <p className="text-center mt-4">
          <a href="/inbox" className="text-blue-500 hover:text-blue-700">
            Go to Inbox →
          </a>
        </p>
      </div>
    </main>
  )
}