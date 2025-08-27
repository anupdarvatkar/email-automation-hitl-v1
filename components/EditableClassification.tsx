'use client'

import { useState } from 'react'
import { EmailClassification } from '@/lib/types'
import ClassificationBadge from './ClassificationBadge'
import ClassificationSelector from './ClassificationSelector'

interface EditableClassificationProps {
  classification: EmailClassification
  onSave: (classification: EmailClassification) => void
}

export default function EditableClassification({ 
  classification, 
  onSave 
}: EditableClassificationProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempClassification, setTempClassification] = useState<EmailClassification>(classification)

  const handleEdit = () => {
    setTempClassification(classification)
    setIsEditing(true)
  }

  const handleSave = () => {
    onSave(tempClassification)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempClassification(classification)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="space-y-3">
        <ClassificationSelector
          currentClassification={tempClassification}
          onClassificationChange={setTempClassification}
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm font-medium"
          >
            Save
          </button>
          <button
            onClick={handleCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <ClassificationBadge classification={classification} />
      <button
        onClick={handleEdit}
        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
      >
        Edit Classification
      </button>
    </div>
  )
}