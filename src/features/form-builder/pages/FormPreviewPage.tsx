import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import FormHelperText from '@mui/material/FormHelperText'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormLabel from '@mui/material/FormLabel'
import Checkbox from '@mui/material/Checkbox'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import SendIcon from '@mui/icons-material/Send'
import AssignmentIcon from '@mui/icons-material/Assignment'
import { useFormConfig } from '../hooks/useFormConfig'
import type { FormField } from '../types/formBuilder.types'

const FormPreviewPage = () => {
  const navigate = useNavigate()
  const { config } = useFormConfig()

  // Build dynamic validation schema
  const validationSchema = Yup.object().shape(
    config.fields.reduce((acc, field) => {
      let schema = Yup.mixed()
      if (field.required) {
        schema = schema.required(`${field.label} is required`)
      }
      acc[field.id] = schema
      return acc
    }, {} as any)
  )

  const formik = useFormik({
    initialValues: config.fields.reduce((acc, field) => {
      acc[field.id] = field.type === 'checkbox' ? false : ''
      return acc
    }, {} as any),
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      console.log('Form Submitted:', values)
      alert('Form submitted successfully! Check console for data.')
    },
  })

  const renderField = (field: FormField) => {
    const { id, label, type, placeholder, options } = field
    const error = formik.touched[id] && Boolean(formik.errors[id])
    const helperText = formik.touched[id] && (formik.errors[id] as string)

    switch (type) {
      case 'textarea':
        return (
          <TextField
            fullWidth
            multiline
            rows={4}
            id={id}
            name={id}
            label={label}
            placeholder={placeholder}
            value={formik.values[id]}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={error}
            helperText={helperText}
            slotProps={{ input: { sx: { borderRadius: 2 } } }}
          />
        )

      case 'select':
        return (
          <FormControl fullWidth error={error}>
            <InputLabel id={`${id}-label`}>{label}</InputLabel>
            <Select
              labelId={`${id}-label`}
              id={id}
              name={id}
              label={label}
              value={formik.values[id]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              sx={{ borderRadius: 2 }}
            >
              {options?.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
          </FormControl>
        )

      case 'radio':
        return (
          <FormControl component="fieldset" error={error}>
            <FormLabel component="legend" sx={{ fontSize: '0.85rem', mb: 1, fontWeight: 500 }}>
              {label}
            </FormLabel>
            <RadioGroup
              row
              name={id}
              value={formik.values[id]}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            >
              {options?.map((opt) => (
                <FormControlLabel
                  key={opt.value}
                  value={opt.value}
                  control={<Radio size="small" />}
                  label={<Typography variant="body2">{opt.label}</Typography>}
                />
              ))}
            </RadioGroup>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
          </FormControl>
        )

      case 'checkbox':
        return (
          <FormControl error={error} component="fieldset">
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  name={id}
                  checked={formik.values[id]}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              }
              label={
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {label}
                  {field.required && <Box component="span" sx={{ color: 'error.main', ml: 0.5 }}>*</Box>}
                </Typography>
              }
            />
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
          </FormControl>
        )

      default: // text, email, number, date
        return (
          <TextField
            fullWidth
            type={type}
            id={id}
            name={id}
            label={label}
            placeholder={placeholder}
            value={formik.values[id]}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={error}
            helperText={helperText}
            slotProps={{
              input: { sx: { borderRadius: 2 } },
              inputLabel: { shrink: type === 'date' || undefined },
            }}
          />
        )
    }
  }

  return (
    <Box sx={{ maxWidth: 640, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <Box
          sx={{
            width: 40, height: 40, borderRadius: 2,
            backgroundColor: 'action.hover',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <AssignmentIcon sx={{ color: 'success.main', fontSize: 20 }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.2 }}>
            Form Preview
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Test your form configuration with real inputs
          </Typography>
        </Box>
        <Button
          variant="text"
          size="small"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/form-builder')}
          sx={{ borderRadius: 2, textTransform: 'none', color: 'text.secondary' }}
        >
          Edit Form
        </Button>
      </Box>

      {config.fields.length === 0 ? (
        <Box
          sx={{
            textAlign: 'center', py: 10,
            backgroundColor: 'background.paper',
            borderRadius: 3,
            border: '1px dashed',
            borderColor: 'divider',
          }}
        >
          <Typography sx={{ color: 'text.secondary', fontSize: '0.95rem', mb: 2 }}>
            No fields to preview. Go back and add some fields!
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/form-builder')}
            sx={{ borderRadius: 2, px: 3 }}
          >
            Go to Builder
          </Button>
        </Box>
      ) : (
        <Box
          component="form"
          onSubmit={formik.handleSubmit}
          sx={{
            p: 4,
            backgroundColor: 'background.paper',
            borderRadius: 4,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          {config.fields.map((field) => (
            <Box key={field.id}>
              {renderField(field)}
            </Box>
          ))}

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            startIcon={<SendIcon />}
            sx={{
              mt: 2,
              py: 1.25,
              borderRadius: 3,
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '1rem',
              boxShadow: '0 4px 12px rgba(99,102,241,0.25)',
              '&:hover': {
                boxShadow: '0 6px 16px rgba(99,102,241,0.3)',
              },
            }}
          >
            Submit Form
          </Button>
        </Box>
      )}
    </Box>
  )
}

export default FormPreviewPage
