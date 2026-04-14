import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import DynamicFormIcon from '@mui/icons-material/DynamicForm'
import VisibilityIcon from '@mui/icons-material/Visibility'
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep'
import { useFormConfig } from '../hooks/useFormConfig'
import FieldConfigurator from '../components/FieldConfigurator'
import FieldList from '../components/FieldList'

const FormBuilderPage = () => {
  const navigate = useNavigate()
  const { config, addField, removeField, moveField, clearConfig } = useFormConfig()

  return (
    <Box sx={{ maxWidth: 860, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4 }}>

      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40, height: 40, borderRadius: 2,
            backgroundColor: 'action.hover',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <DynamicFormIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.2 }}>
            Form Builder
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Design your form structure and field types
          </Typography>
        </Box>

        <Box sx={{ ml: 'auto', display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <Chip
            label={`${config.fields.length} field${config.fields.length !== 1 ? 's' : ''}`}
            size="small"
            sx={{
              fontWeight: 600, fontSize: '0.75rem',
              backgroundColor: 'action.hover',
              color: 'secondary.main',
              border: '1px solid', borderColor: 'divider',
            }}
          />
          {config.fields.length > 0 && (
            <Button
              variant="outlined"
              size="small"
              startIcon={<DeleteSweepIcon />}
              onClick={clearConfig}
              sx={{
                borderRadius: 2, textTransform: 'none', fontSize: '0.8rem',
                borderColor: 'error.main', color: 'error.main',
                '&:hover': { borderColor: 'error.main', backgroundColor: 'action.hover' },
              }}
            >
              Clear All
            </Button>
          )}
          <Button
            variant="contained"
            size="small"
            startIcon={<VisibilityIcon />}
            onClick={() => navigate('/form-preview')}
            disabled={config.fields.length === 0}
            sx={{
              borderRadius: 2, textTransform: 'none',
              fontWeight: 600, px: 2,
              boxShadow: 'none', '&:hover': { boxShadow: 'none' },
            }}
          >
            Preview Form
          </Button>
        </Box>
      </Box>

      {/* Field configurator */}
      <FieldConfigurator onAdd={addField} />

      <Divider sx={{ my: 3 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, px: 1 }}>
          CONFIGURED FIELDS
        </Typography>
      </Divider>

      {/* Field list */}
      <FieldList
        fields={config.fields}
        onRemove={removeField}
        onReorder={moveField}
      />
    </Box>
  )
}

export default FormBuilderPage
