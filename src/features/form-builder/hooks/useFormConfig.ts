import { useState, useCallback } from 'react'
import type { FormConfig, FormField } from '../types/formBuilder.types'

const STORAGE_KEY = 'form-builder-config'

const loadConfig = (): FormConfig => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { fields: [], updatedAt: '' }
  } catch {
    return { fields: [], updatedAt: '' }
  }
}

const saveConfig = (config: FormConfig) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
}

export const useFormConfig = () => {
  const [config, setConfig] = useState<FormConfig>(loadConfig)

  const addField = useCallback((field: FormField) => {
    setConfig((prev) => {
      const next = {
        fields: [...prev.fields, field],
        updatedAt: new Date().toISOString(),
      }
      saveConfig(next)
      return next
    })
  }, [])

  const removeField = useCallback((id: string) => {
    setConfig((prev) => {
      const next = {
        fields: prev.fields.filter((f) => f.id !== id),
        updatedAt: new Date().toISOString(),
      }
      saveConfig(next)
      return next
    })
  }, [])

  const moveField = useCallback((fromIndex: number, toIndex: number) => {
    setConfig((prev) => {
      const fields = [...prev.fields]
      const [moved] = fields.splice(fromIndex, 1)
      fields.splice(toIndex, 0, moved)
      const next = { fields, updatedAt: new Date().toISOString() }
      saveConfig(next)
      return next
    })
  }, [])

  const clearConfig = useCallback(() => {
    const empty: FormConfig = { fields: [], updatedAt: new Date().toISOString() }
    saveConfig(empty)
    setConfig(empty)
  }, [])

  return { config, addField, removeField, moveField, clearConfig }
}
