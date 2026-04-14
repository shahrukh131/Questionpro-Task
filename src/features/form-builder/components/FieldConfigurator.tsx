import { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { v4 as uuidv4 } from 'uuid'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import FormHelperText from '@mui/material/FormHelperText'
import Button from '@mui/material/Button'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import Chip from '@mui/material/Chip'
// import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add'
// import CloseIcon from '@mui/icons-material/Close'
import type { FormField, FieldType, FieldOption } from '../types/formBuilder.types'

const FIELD_TYPES: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text Input' },
  { value: 'email', label: 'Email' },
  { value: 'number', label: 'Number' },
  { value: 'textarea', label: 'Text Area' },
  { value: 'select', label: 'Dropdown (Select)' },
  { value: 'radio', label: 'Radio Buttons' },
  { value: 'checkbox', label: 'Checkboxes' },
  { value: 'date', label: 'Date Picker' },
]

const OPTION_TYPES: FieldType[] = ['select', 'radio', 'checkbox']

const validationSchema = Yup.object({
  label: Yup.string().trim().required('Label is required').min(2, 'At least 2 characters'),
  type: Yup.string().required('Field type is required'),
  placeholder: Yup.string(),
})

interface Props {
  onAdd: (field: FormField) => void
}

const FieldConfigurator = ({ onAdd }: Props) => {
  const [optionInput, setOptionInput] = useState('')
  const [options, setOptions] = useState<FieldOption[]>([])
  const [optionError, setOptionError] = useState('')

  const formik = useFormik({
    initialValues: {
      label: '',
      type: 'text' as FieldType,
      placeholder: '',
      required: false,
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      const needsOptions = OPTION_TYPES.includes(values.type)
      if (needsOptions && options.length === 0) {
        setOptionError('Add at least one option')
        return
      }

      const newField: FormField = {
        id: uuidv4(),
        label: values.label.trim(),
        type: values.type,
        placeholder: values.placeholder.trim() || undefined,
        required: values.required,
        options: needsOptions ? options : undefined,
      }

      onAdd(newField)
      resetForm()
      setOptions([])
      setOptionInput('')
      setOptionError('')
    },
  })

  const handleAddOption = () => {
    const trimmed = optionInput.trim()
    if (!trimmed) return
    if (options.some((o) => o.value === trimmed.toLowerCase())) {
      setOptionError('Duplicate option')
      return
    }
    setOptions((prev) => [...prev, { label: trimmed, value: trimmed.toLowerCase() }])
    setOptionInput('')
    setOptionError('')
  }

  const handleRemoveOption = (value: string) => {
    setOptions((prev) => prev.filter((o) => o.value !== value))
  }

  const needsOptions = OPTION_TYPES.includes(formik.values.type)

  return (
    <Box
      component="form"
      onSubmit={formik.handleSubmit}
      sx={{
        p: 3,
        backgroundColor: 'background.paper',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
      }}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2.5, fontSize: '0.95rem' }}>
        Add New Field
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {/* Label */}
        <TextField
          size="small"
          label="Field Label"
          name="label"
          value={formik.values.label}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.label && Boolean(formik.errors.label)}
          helperText={formik.touched.label && formik.errors.label}
          sx={{ flex: '1 1 200px' }}
          slotProps={{ input: { sx: { borderRadius: 2 } } }}
        />

        {/* Type */}
        <FormControl size="small" sx={{ flex: '1 1 180px' }}>
          <InputLabel>Field Type</InputLabel>
          <Select
            label="Field Type"
            name="type"
            value={formik.values.type}
            onChange={(e) => {
              formik.setFieldValue('type', e.target.value)
              setOptions([])
              setOptionError('')
            }}
            sx={{ borderRadius: 2 }}
          >
            {FIELD_TYPES.map((ft) => (
              <MenuItem key={ft.value} value={ft.value}>
                {ft.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Placeholder */}
        {!needsOptions && (
          <TextField
            size="small"
            label="Placeholder (optional)"
            name="placeholder"
            value={formik.values.placeholder}
            onChange={formik.handleChange}
            sx={{ flex: '1 1 200px' }}
            slotProps={{ input: { sx: { borderRadius: 2 } } }}
          />
        )}
      </Box>

      {/* Options builder — for select / radio / checkbox */}
      {needsOptions && (
        <Box sx={{ mt: 2.5 }}>
          <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', mb: 1, display: 'block' }}>
            Options
          </Typography>

          <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
            <TextField
              size="small"
              placeholder="Add an option..."
              value={optionInput}
              onChange={(e) => setOptionInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddOption() } }}
              error={Boolean(optionError)}
              sx={{ flex: 1 }}
              slotProps={{ input: { sx: { borderRadius: 2 } } }}
            />
            <Button
              variant="outlined"
              size="small"
              onClick={handleAddOption}
              sx={{ borderRadius: 2, textTransform: 'none', minWidth: 80 }}
            >
              Add
            </Button>
          </Box>

          {optionError && (
            <FormHelperText error sx={{ mt: 0, mb: 1 }}>{optionError}</FormHelperText>
          )}

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {options.map((opt) => (
              <Chip
                key={opt.value}
                label={opt.label}
                size="small"
                onDelete={() => handleRemoveOption(opt.value)}
                sx={{ borderRadius: '6px', fontSize: '0.78rem' }}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Required toggle + submit */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 2.5 }}>
        <FormControlLabel
          control={
            <Switch
              size="small"
              checked={formik.values.required}
              onChange={(e) => formik.setFieldValue('required', e.target.checked)}
              color="primary"
            />
          }
          label={
            <Typography variant="body2" sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
              Required field
            </Typography>
          }
        />

        <Button
          type="submit"
          variant="contained"
          size="small"
          startIcon={<AddIcon />}
          sx={{
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            px: 2.5,
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          }}
        >
          Add Field
        </Button>
      </Box>
    </Box>
  )
}

export default FieldConfigurator
