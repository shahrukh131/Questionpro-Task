import ListAltIcon from '@mui/icons-material/ListAlt'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import PendingActionsIcon from '@mui/icons-material/PendingActions'
import styles from './TodoStats.module.css'

interface Props {
  total: number
  completed: number
  pending: number
  percentage: number
}

const TodoStats = ({ total, completed, pending, percentage }: Props) => {
  return (
    <div className={styles.statsGrid}>
      {/* Total Tasks */}
      <div className={`${styles.card} ${styles.total}`}>
        <div className={styles.cardHeader}>
          <span className={styles.title}>Total Tasks</span>
          <div className={styles.iconWrapper}>
            <ListAltIcon sx={{ fontSize: 20 }} />
          </div>
        </div>
        <div className={styles.value}>{total}</div>
        <div className={styles.trend} style={{ color: 'var(--color-text-muted)' }}>
          Overview of all tasks
        </div>
      </div>

      {/* Completed */}
      <div className={`${styles.card} ${styles.completed}`}>
        <div className={styles.cardHeader}>
          <span className={styles.title}>Completed</span>
          <div className={styles.iconWrapper}>
            <CheckCircleOutlinedIcon sx={{ fontSize: 20 }} />
          </div>
        </div>
        <div className={styles.value}>{completed}</div>
        <div className={styles.progressContainer}>
          <div
            className={styles.progressBar}
            style={{ width: `${percentage}%`, backgroundColor: 'var(--color-success)' }}
          />
        </div>
        <div className={styles.trend} style={{ color: 'var(--color-success)' }}>
          {percentage}% completion rate
        </div>
      </div>

      {/* Pending */}
      <div className={`${styles.card} ${styles.pending}`}>
        <div className={styles.cardHeader}>
          <span className={styles.title}>Pending</span>
          <div className={styles.iconWrapper}>
            <PendingActionsIcon sx={{ fontSize: 20 }} />
          </div>
        </div>
        <div className={styles.value}>{pending}</div>
        <div className={styles.progressContainer}>
          <div
            className={styles.progressBar}
            style={{ width: `${100 - percentage}%`, backgroundColor: 'var(--color-warning)' }}
          />
        </div>
        <div className={styles.trend} style={{ color: 'var(--color-warning)' }}>
          Needs your attention
        </div>
      </div>
    </div>
  )
}

export default TodoStats
