'use client'

import { useState } from 'react'
import { Email, EmailClassification } from '@/lib/types'
import EditableClassification from '@/components/EditableClassification'
import ExtractionForm from '@/components/ExtractionForm'
import ExtractionDisplay from '@/components/ExtractionDisplay'

interface EmailDetailsClientProps {
  email: Email
}

export default function EmailDetailsClient({ email }: EmailDetailsClientProps) {
  const [currentClassification, setCurrentClassification] = useState<EmailClassification>(email.classification)
  const [isUpdating, setIsUpdating] = useState(false)
  const [showExtractionForm, setShowExtractionForm] = useState(false)
  const [extractionKey, setExtractionKey] = useState(0) // For refreshing extraction display

  const updateClassification = async (classification: EmailClassification) => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/emails/${email.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classification })
      })

      if (response.ok) {
        setCurrentClassification(classification)
        setExtractionKey(prev => prev + 1) // Refresh extraction display
        console.log(`Email ${email.id} classified as: ${classification}`)
      } else {
        console.error('Failed to update classification')
      }
    } catch (error) {
      console.error('Error updating classification:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden" style={{ minHeight: 'calc(100vh - 12rem)' }}>
      <div className="flex flex-col lg:grid lg:grid-cols-5 lg:h-full min-h-full">
        {/* Left Pane - Email Content (60%) */}
        <div className="lg:col-span-3 flex flex-col lg:border-r border-gray-200 order-1 lg:order-1">
          {/* Email Header */}
          <div className="border-b border-gray-200 p-4 lg:p-6 flex-shrink-0">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3">
              {email.subject}
            </h1>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-600">
              <div>
                <p><strong>From:</strong> {email.from}</p>
                <p><strong>Date:</strong> {email.date}</p>
              </div>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full self-start ${
                email.status === 'pending' 
                  ? 'bg-yellow-100 text-yellow-800'
                  : email.status === 'processed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {email.status}
              </span>
            </div>
          </div>
          
          {/* Email Body - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6" style={{ maxHeight: 'calc(100vh - 20rem)' }}>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-800 leading-relaxed text-sm lg:text-base">
                {email.body}
              </div>
            </div>
          </div>
        </div>

        {/* Right Pane - Actions (40%) */}
        <div className="lg:col-span-2 flex flex-col bg-gray-50 order-2 lg:order-2 border-t lg:border-t-0 lg:border-l border-gray-200">
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
              {/* Classification Section */}
              <div className="bg-white rounded-lg p-4 shadow-sm">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Classification</h3>
                <EditableClassification 
                  classification={currentClassification}
                  onSave={updateClassification}
                />
                {isUpdating && <p className="mt-2 text-xs text-gray-500">Updating...</p>}
              </div>

              {/* Data Extraction Section */}
              {currentClassification !== 'unclassified' && (
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-900">Data Extraction</h3>
                    <button
                      onClick={() => setShowExtractionForm(!showExtractionForm)}
                      className="px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100"
                    >
                      {showExtractionForm ? 'Hide Form' : 'Extract Data'}
                    </button>
                  </div>

                  {/* Show existing extraction data */}
                  <div key={extractionKey} className="mb-4">
                    <ExtractionDisplay emailId={email.id} />
                  </div>

                  {/* Show extraction form when requested */}
                  {showExtractionForm && (
                    <div className="border border-gray-200 rounded p-3 lg:p-4 bg-gray-50 max-h-80 lg:max-h-96 overflow-y-auto">
                      <ExtractionForm
                        emailId={email.id}
                        classification={currentClassification}
                        onSave={() => {
                          setExtractionKey(prev => prev + 1) // Refresh display
                          setShowExtractionForm(false) // Hide form after save
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Action Buttons - Fixed at bottom */}
          <div className="flex-shrink-0 p-4 lg:p-6 bg-white border-t border-gray-200">
            <div className="flex lg:flex-col gap-2 lg:space-y-2">
              <button className="flex-1 lg:w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                Approve
              </button>
              <button className="flex-1 lg:w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                Reject
              </button>
              <button className="flex-1 lg:w-full bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-md text-sm font-medium">
                Processed
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}