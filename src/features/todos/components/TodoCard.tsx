import Chip from '@mui/material/Chip'
import Avatar from '@mui/material/Avatar'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import type { TodoWithUser } from '../types/todo.types'
import styles from './TodoCard.module.css'

interface Props {
  todo: TodoWithUser
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

// Premium color palette for avatars
const avatarColors = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#3b82f6', '#ef4444', '#14b8a6',
]
const getAvatarColor = (id: number) => avatarColors[id % avatarColors.length]

const TodoCard = ({ todo }: Props) => {
  const statusColor = todo.completed ? 'var(--color-success)' : 'var(--color-warning)'
  
  return (
    <div className={`${styles.card} ${todo.completed ? styles.cardCompleted : ''}`}>
      {/* Dynamic Status Accent */}
      <div className={styles.statusAccent} style={{ backgroundColor: statusColor }} />

      {/* Checkbox Icon */}
      <div className={styles.checkboxWrapper}>
        {todo.completed ? (
          <CheckCircleIcon sx={{ color: 'var(--color-success)', fontSize: 22 }} />
        ) : (
          <RadioButtonUncheckedIcon sx={{ color: 'var(--color-text-muted)', fontSize: 22 }} />
        )}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <h3 className={`${styles.title} ${todo.completed ? styles.titleCompleted : ''}`}>
          {todo.title}
        </h3>

        <div className={styles.meta}>
          <div className={styles.userBadge}>
            <Avatar
              sx={{
                width: 20,
                height: 20,
                fontSize: '0.6rem',
                fontWeight: 800,
                backgroundColor: getAvatarColor(todo.userId),
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              }}
            >
              {getInitials(todo.userName)}
            </Avatar>
            <span className={styles.userName}>{todo.userName}</span>
          </div>

          <Chip
            label={todo.completed ? 'Completed' : 'Pending'}
            className={styles.statusChip}
            sx={{
              backgroundColor: todo.completed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              color: todo.completed ? 'var(--color-success)' : 'var(--color-warning)',
              border: '1px solid',
              borderColor: todo.completed ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default TodoCard
