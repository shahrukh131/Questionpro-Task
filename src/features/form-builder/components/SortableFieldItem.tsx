import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Chip from '@mui/material/Chip'
import Tooltip from '@mui/material/Tooltip'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import type { FormField } from '../types/formBuilder.types'

const TYPE_COLORS: Record<string, string> = {
  text: '#6366f1',
  email: '#8b5cf6',
  number: '#3b82f6',
  textarea: '#0ea5e9',
  select: '#f59e0b',
  radio: '#10b981',
  checkbox: '#ec4899',
  date: '#ef4444',
}

interface Props {
  field: FormField
  onRemove: (id: string) => void
}

const SortableFieldItem = ({ field, onRemove }: Props) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <Box
      ref={setNodeRef}
      style={style}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 1.75,
        backgroundColor: isDragging ? 'action.hover' : 'background.paper',
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: isDragging ? 'primary.main' : 'divider',
        boxShadow: isDragging
          ? '0 8px 24px rgba(99,102,241,0.18)'
          : '0 1px 3px rgba(0,0,0,0.04)',
        opacity: isDragging ? 0.92 : 1,
        cursor: isDragging ? 'grabbing' : 'default',
        transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
        zIndex: isDragging ? 999 : 'auto',
        '&:hover': {
          borderColor: isDragging ? 'primary.300' : 'primary.200',
          boxShadow: isDragging
            ? '0 8px 24px rgba(99,102,241,0.18)'
            : '0 2px 8px rgba(99,102,241,0.08)',
        },
      }}
    >
      {/* Drag handle */}
      <Tooltip title="Drag to reorder">
        <Box
          {...attributes}
          {...listeners}
          sx={{
            display: 'flex',
            alignItems: 'center',
            cursor: isDragging ? 'grabbing' : 'grab',
            color: isDragging ? 'primary.main' : 'text.disabled',
            flexShrink: 0,
            borderRadius: 1,
            p: 0.25,
            '&:hover': { color: 'primary.main', backgroundColor: 'action.hover' },
            transition: 'color 0.15s ease',
          }}
        >
          <DragIndicatorIcon sx={{ fontSize: 18 }} />
        </Box>
      </Tooltip>

      {/* Type color dot */}
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          flexShrink: 0,
          backgroundColor: TYPE_COLORS[field.type] ?? '#6366f1',
          boxShadow: `0 0 0 2px ${TYPE_COLORS[field.type] ?? '#6366f1'}28`,
        }}
      />

      {/* Index badge */}
      <Typography
        variant="caption"
        sx={{
          fontWeight: 700,
          color: 'text.disabled',
          fontSize: '0.7rem',
          minWidth: 14,
          flexShrink: 0,
        }}
      >
        {/* rendered by parent */}
      </Typography>

      {/* Label */}
      <Typography
        variant="body2"
        sx={{ flex: 1, fontWeight: 600, fontSize: '0.875rem', color: 'text.primary' }}
      >
        {field.label}
        {field.required && (
          <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
            *
          </Typography>
        )}
      </Typography>

      {/* Options count */}
      {field.options && field.options.length > 0 && (
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
          {field.options.length} opts
        </Typography>
      )}

      {/* Type chip */}
      <Chip
        label={field.type}
        size="small"
        sx={{
          fontSize: '0.7rem',
          fontWeight: 600,
          height: 20,
          borderRadius: '5px',
          backgroundColor: `${TYPE_COLORS[field.type] ?? '#6366f1'}18`,
          color: TYPE_COLORS[field.type] ?? 'grey.700',
        }}
      />

      {/* Delete */}
      <Tooltip title="Remove field">
        <IconButton
          size="small"
          onClick={() => onRemove(field.id)}
          sx={{
            color: 'text.secondary',
            flexShrink: 0,
            '&:hover': { color: 'error.main', backgroundColor: 'action.hover' },
          }}
        >
          <DeleteOutlinedIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Tooltip>
    </Box>
  )
}

export default SortableFieldItem
