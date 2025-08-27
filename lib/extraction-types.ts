export interface ExtractionField {
  id: string
  classification: string
  fieldName: string
  fieldLabel: string
  fieldType: 'text' | 'email' | 'date' | 'number' | 'select' | 'textarea'
  isRequired: boolean
  options?: string[]
  placeholder?: string
  validationRule?: string
  displayOrder: number
}

export interface ExtractionData {
  fieldId: string
  fieldName: string
  fieldLabel: string
  value: string
}

export interface EmailExtraction {
  id?: string
  data: ExtractionData[]
}