import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import SortableFieldItem from './SortableFieldItem'
import type { FormField } from '../types/formBuilder.types'

interface Props {
  fields: FormField[]
  onRemove: (id: string) => void
  onReorder: (oldIndex: number, newIndex: number) => void
}

const FieldList = ({ fields, onRemove, onReorder }: Props) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // prevent accidental drags on click
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = fields.findIndex((f) => f.id === active.id)
    const newIndex = fields.findIndex((f) => f.id === over.id)
    onReorder(oldIndex, newIndex)
  }

  if (fields.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          backgroundColor: 'background.paper',
          borderRadius: 3,
          border: '1px dashed',
          borderColor: 'divider',
        }}
      >
        <Typography sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>
          No fields yet — add your first field above
        </Typography>
      </Box>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis, restrictToParentElement]}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={fields.map((f) => f.id)}
        strategy={verticalListSortingStrategy}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {fields.map((field) => (
            <SortableFieldItem
              key={field.id}
              field={field}
              onRemove={onRemove}
            />
          ))}
        </Box>
      </SortableContext>
    </DndContext>
  )
}

export default FieldList
