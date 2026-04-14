import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Pagination from '@mui/material/Pagination'
import Chip from '@mui/material/Chip'
import DashboardIcon from '@mui/icons-material/Dashboard'
import { useTodos } from '../hooks/useTodos'
import { useTodoFilterStore } from '../store/todoFilterStore'
import TodoFilters from '../components/TodoFilters'
import TodoCard from '../components/TodoCard'
import TodoCardSkeleton from '../components/TodoCardSkeleton'
import TodoStats from '../components/TodoStats'

const TodoListPage = () => {
  const {
    userId, status, search, page,
    setUserId, setStatus, setSearch, setPage, resetFilters,
  } = useTodoFilterStore()

  const filters = { userId, status, search, page }

  const { 
    todos, totalPages, totalCount, dashboardTotalCount,
    completedCount, pendingCount, completionPercentage,
    users, isLoading 
  } = useTodos(filters)

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto', px: { xs: 2, sm: 3 }, py: 4 }}>

      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <Box
          sx={{
            width: 42, height: 42, borderRadius: 3,
            backgroundColor: 'primary.50',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <DashboardIcon sx={{ color: 'primary.main', fontSize: 24 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
            Task Dashboard
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Manage and track your project tasks in real-time
          </Typography>
        </Box>
      </Box>

      {/* Statistics Dashboard */}
      <TodoStats 
        total={dashboardTotalCount}
        completed={completedCount}
        pending={pendingCount}
        percentage={completionPercentage}
      />

      {/* Filters */}
      <TodoFilters
        filters={filters}
        users={users}
        onUserChange={setUserId}
        onStatusChange={setStatus}
        onSearchChange={setSearch}
        onReset={resetFilters}
      />

      {/* List Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, px: 1 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
          Recent Tasks
        </Typography>
        <Chip 
          label={`${totalCount} Match${totalCount !== 1 ? 'es' : ''}`}
          size="small"
          sx={{ fontWeight: 700, fontSize: '0.7rem', backgroundColor: 'action.hover', color: 'text.secondary' }}
        />
      </Box>

      {/* Todo List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 4 }}>
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <TodoCardSkeleton key={i} />)
        ) : todos.length > 0 ? (
          todos.map((todo) => <TodoCard key={todo.id} todo={todo} />)
        ) : (
          <Box
            sx={{
              textAlign: 'center', py: 8,
              backgroundColor: 'background.paper', borderRadius: 4,
              border: '1px dashed', borderColor: 'divider',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              No tasks found matching your filters
            </Typography>
          </Box>
        )}
      </Box>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, val) => setPage(val)}
            color="primary"
            size="medium"
            sx={{
              '& .MuiPaginationItem-root': {
                borderRadius: 2,
                fontWeight: 600,
              },
            }}
          />
        </Box>
      )}
    </Box>
  )
}

export default TodoListPage
