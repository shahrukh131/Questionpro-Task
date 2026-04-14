import { useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useThemeStore } from '../../store/themeStore'

interface Props {
  children: ReactNode
}

const AppThemeProvider = ({ children }: Props) => {
  const { mode } = useThemeStore()
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)')

  const activeMode = mode === 'system' ? (prefersDarkMode ? 'dark' : 'light') : mode

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeMode)
  }, [activeMode])

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: activeMode,
          primary: {
            main: '#6366f1',
            light: '#818cf8',
            dark: '#4f46e5',
            contrastText: '#ffffff',
          },
          secondary: {
            main: '#ec4899',
            light: '#f472b6',
            dark: '#db2777',
            contrastText: '#ffffff',
          },
          background: {
            default: activeMode === 'dark' ? '#0f172a' : '#f8fafc',
            paper: activeMode === 'dark' ? '#1e293b' : '#ffffff',
          },
          text: {
            primary: activeMode === 'dark' ? '#f1f5f9' : '#0f172a',
            secondary: activeMode === 'dark' ? '#94a3b8' : '#475569',
          },
          divider: activeMode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
        },
        typography: {
          fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
          button: {
            textTransform: 'none',
            fontWeight: 600,
          },
        },
        shape: {
          borderRadius: 12,
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                boxShadow: 'none',
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: 'none',
              },
            },
          },
        },
      }),
    [activeMode]
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

export default AppThemeProvider
