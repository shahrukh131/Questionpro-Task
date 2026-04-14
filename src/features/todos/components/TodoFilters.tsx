import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import SearchIcon from '@mui/icons-material/Search'
import FilterListOffIcon from '@mui/icons-material/FilterListOff'
import type { User, StatusFilter, TodoFilterParams } from '../types/todo.types'
import styles from './TodoFilters.module.css'

interface Props {
  filters: TodoFilterParams
  users: User[]
  onUserChange: (userId: TodoFilterParams['userId']) => void
  onStatusChange: (status: StatusFilter) => void
  onSearchChange: (search: string) => void
  onReset: () => void
}

const TodoFilters = ({
  filters,
  users,
  onUserChange,
  onStatusChange,
  onSearchChange,
  onReset,
}: Props) => {
  return (
    <div className={styles.filterBar}>
      {/* Search */}
      <div className={styles.searchWrapper}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search todos..."
          value={filters.search}
          onChange={(e) => onSearchChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'grey.400', fontSize: 18 }} />
                </InputAdornment>
              ),
              sx: { borderRadius: 3, fontSize: '0.875rem', backgroundColor: 'background.default' },
            },
          }}
        />
      </div>

      {/* User filter */}
      <div className={styles.selectWrapper}>
        <FormControl fullWidth size="small">
          <InputLabel>User</InputLabel>
          <Select
            label="User"
            value={filters.userId}
            onChange={(e) => onUserChange(e.target.value as TodoFilterParams['userId'])}
            sx={{ borderRadius: 3, fontSize: '0.875rem', backgroundColor: 'background.default' }}
          >
            <MenuItem value="all">All Users</MenuItem>
            {users.map((u) => (
              <MenuItem key={u.id} value={u.id}>
                {u.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      {/* Status filter */}
      <div className={styles.selectWrapper}>
        <FormControl fullWidth size="small">
          <InputLabel>Status</InputLabel>
          <Select
            label="Status"
            value={filters.status}
            onChange={(e) => onStatusChange(e.target.value as StatusFilter)}
            sx={{ borderRadius: 3, fontSize: '0.875rem', backgroundColor: 'background.default' }}
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
          </Select>
        </FormControl>
      </div>

      {/* Reset */}
      <Button
        variant="outlined"
        startIcon={<FilterListOffIcon />}
        onClick={onReset}
        className={styles.resetButton}
      >
        Reset
      </Button>
    </div>
  )
}

export default TodoFilters
