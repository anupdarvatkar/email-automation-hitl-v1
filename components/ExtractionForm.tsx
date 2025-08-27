'use client'

import { useState, useEffect } from 'react'
import { EmailClassification } from '@/lib/types'
import { ExtractionField, EmailExtraction } from '@/lib/extraction-types'

interface ExtractionFormProps {
  emailId: string
  classification: EmailClassification
  onSave?: () => void
}

export default function ExtractionForm({ 
  emailId, 
  classification, 
  onSave 
}: ExtractionFormProps) {
  const [fields, setFields] = useState<ExtractionField[]>([])
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [existingData, setExistingData] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchFieldsAndData()
  }, [emailId, classification])

  const fetchFieldsAndData = async () => {
    try {
      setLoading(true)
      
      // Fetch extraction fields for this classification
      const fieldsResponse = await fetch(`/api/extraction/fields/${classification}`)
      if (!fieldsResponse.ok) throw new Error('Failed to fetch fields')
      const fieldsData = await fieldsResponse.json()
      
      // Fetch existing extraction data for this email
      const extractionResponse = await fetch(`/api/extraction/${emailId}`)
      if (!extractionResponse.ok) throw new Error('Failed to fetch extraction data')
      const extractionData = await extractionResponse.json()
      
      setFields(fieldsData)
      
      // Build existing data lookup
      const existing: Record<string, string> = {}
      const form: Record<string, string> = {}
      
      extractionData.data?.forEach((item: any) => {
        existing[item.fieldName] = item.value
        form[item.fieldName] = item.value
      })
      
      setExistingData(existing)
      setFormData(form)
    } catch (err) {
      setError('Failed to load extraction form')
      console.error('Error fetching extraction data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }))
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)

      // Prepare extraction data
      const extractedData = fields.map(field => ({
        fieldId: field.id,
        value: formData[field.fieldName] || ''
      }))

      const response = await fetch(`/api/extraction/${emailId}`, {
        method: existingData && Object.keys(existingData).length > 0 ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ extractedData })
      })

      if (!response.ok) {
        throw new Error('Failed to save extraction data')
      }

      const result = await response.json()
      console.log('Extraction data saved:', result)
      
      // Update existing data to reflect saved state
      setExistingData({ ...formData })
      
      if (onSave) onSave()
    } catch (err) {
      setError('Failed to save extraction data')
      console.error('Error saving extraction data:', err)
    } finally {
      setSaving(false)
    }
  }

  const hasChanges = () => {
    return fields.some(field => 
      (formData[field.fieldName] || '') !== (existingData[field.fieldName] || '')
    )
  }

  const renderField = (field: ExtractionField) => {
    const value = formData[field.fieldName] || ''
    const commonProps = {
      id: field.fieldName,
      value,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => 
        handleInputChange(field.fieldName, e.target.value),
      className: "block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm",
      placeholder: field.placeholder || '',
      required: field.isRequired
    }

    switch (field.fieldType) {
      case 'textarea':
        return (
          <textarea
            {...commonProps}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-vertical"
          />
        )
      
      case 'select':
        return (
          <select {...commonProps}>
            <option value="">Select {field.fieldLabel}</option>
            {field.options?.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        )
      
      case 'date':
        return <input {...commonProps} type="date" />
      
      case 'number':
        return <input {...commonProps} type="number" />
      
      case 'email':
        return <input {...commonProps} type="email" />
      
      default:
        return <input {...commonProps} type="text" />
    }
  }

  if (loading) {
    return (
      <div className="p-4 text-center">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-sm text-gray-600">Loading extraction form...</p>
      </div>
    )
  }

  if (fields.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          No extraction fields configured for this email classification.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Extract Data</h3>
        {Object.keys(existingData).length > 0 && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Previously Extracted
          </span>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-3">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <form className="space-y-4">
        {fields.map(field => (
          <div key={field.fieldName}>
            <label 
              htmlFor={field.fieldName}
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {field.fieldLabel}
              {field.isRequired && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            {renderField(field)}
          </div>
        ))}
      </form>

      <div className="flex gap-3 pt-4 border-t">
        <button
          onClick={handleSave}
          disabled={saving || !hasChanges()}
          className={`px-4 py-2 rounded-md text-sm font-medium ${
            saving || !hasChanges()
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {saving ? 'Saving...' : 'Save Extraction Data'}
        </button>
        
        {hasChanges() && (
          <button
            onClick={() => setFormData({ ...existingData })}
            className="px-4 py-2 rounded-md text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200"
          >
            Reset Changes
          </button>
        )}
      </div>
    </div>
  )
}