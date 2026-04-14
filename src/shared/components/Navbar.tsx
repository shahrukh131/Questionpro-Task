import { NavLink } from 'react-router-dom'
import ChecklistIcon from '@mui/icons-material/FactCheck'
import ConstructionIcon from '@mui/icons-material/Construction'
import AssignmentIcon from '@mui/icons-material/Assignment'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import IconButton from '@mui/material/IconButton'

import styles from './Navbar.module.css'
import { useThemeStore } from '../../store/themeStore'

const navItems = [
  { label: 'Todo List', path: '/todos', icon: <ChecklistIcon sx={{ fontSize: 18 }} /> },
  { label: 'Form Builder', path: '/form-builder', icon: <ConstructionIcon sx={{ fontSize: 18 }} /> },
  { label: 'Form Preview', path: '/form-preview', icon: <AssignmentIcon sx={{ fontSize: 18 }} /> },
]

const Navbar = () => {
  const { mode, setMode } = useThemeStore()

  const toggleTheme = () => {
    if (mode === 'light') setMode('dark')
    else if (mode === 'dark') setMode('system')
    else setMode('light')
  }

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo / Brand */}
        <NavLink to="/todos" className={styles.brand}>
          <div className={styles.logoIcon}>
            <AutoAwesomeIcon sx={{ fontSize: 18 }} />
          </div>
          <span className={styles.logoText}>React Assessment (QuestionPRO)</span>
        </NavLink>

        {/* Navigation */}
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
          <IconButton
            onClick={toggleTheme}
            size="small"
            sx={{ ml: 1, color: 'var(--color-text-muted)' }}
            title={`Current theme: ${mode}`}
          >
            {mode === 'dark' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
          </IconButton>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
