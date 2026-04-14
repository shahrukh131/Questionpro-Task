import Box from '@mui/material/Box'
import Skeleton from '@mui/material/Skeleton'

const TodoCardSkeleton = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      p: '16px 20px',
      backgroundColor: 'background.paper',
      borderRadius: 4,
      border: '1px solid',
      borderColor: 'divider',
    }}
  >
    <Skeleton variant="circular" width={22} height={22} sx={{ flexShrink: 0 }} />
    <Box sx={{ flex: 1 }}>
      <Skeleton variant="text" width="60%" height={24} sx={{ borderRadius: 1 }} />
      <Skeleton variant="text" width="20%" height={16} sx={{ mt: 0.5, borderRadius: 1 }} />
    </Box>
    <Skeleton variant="rounded" width={80} height={22} sx={{ borderRadius: '6px' }} />
  </Box>
)

export default TodoCardSkeleton
