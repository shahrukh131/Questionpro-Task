export type FieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date'

export interface FieldOption {
  label: string
  value: string
}

export interface FormField {
  id: string
  label: string
  type: FieldType
  placeholder?: string
  required: boolean
  options?: FieldOption[] // for select, radio, checkbox
}

export interface FormConfig {
  fields: FormField[]
  updatedAt: string
}
