import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
  useTheme,
} from '@mui/material'
import {
  DarkMode,
  LightMode,
  TaskAlt,
  Home,
  Assignment,
  People,
} from '@mui/icons-material'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch, useAppSelector, toggleTheme } from '../../store'

export function Header() {
  const dispatch = useAppDispatch()
  const themeMode = useAppSelector((state) => state.theme.mode)
  const theme = useTheme()
  const navigate = useNavigate()
  const location = useLocation()

  const handleToggleTheme = () => {
    dispatch(toggleTheme())
  }

  const navItems = [
    { label: 'Home', path: '/', icon: <Home /> },
    { label: 'Tasks', path: '/tasks', icon: <Assignment /> },
    { label: 'Users', path: '/users', icon: <People /> },
  ]

  return (
    <AppBar
      position="sticky"
      color="default"
      sx={{
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Toolbar className="flex justify-between">
        {/* Logo and Brand */}
        <Box
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <TaskAlt color="primary" />
          <Typography
            variant="h6"
            component="div"
            className="font-bold"
            sx={{ color: theme.palette.primary.main }}
          >
            Smart Task Manager
          </Typography>
        </Box>

        {/* Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Desktop Navigation */}
          {navItems.map((item) => (
            <Button
              key={item.path}
              startIcon={item.icon}
              onClick={() => navigate(item.path)}
              variant={location.pathname === item.path ? 'contained' : 'text'}
              size="small"
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            >
              {item.label}
            </Button>
          ))}

          {/* Mobile Navigation */}
          {navItems.map((item) => (
            <IconButton
              key={`mobile-${item.path}`}
              onClick={() => navigate(item.path)}
              color={location.pathname === item.path ? 'primary' : 'default'}
              size="small"
              sx={{ display: { xs: 'flex', sm: 'none' } }}
            >
              {item.icon}
            </IconButton>
          ))}

          {/* Theme Toggle */}
          <IconButton
            onClick={handleToggleTheme}
            color="inherit"
            aria-label="toggle theme"
            sx={{ ml: 1 }}
          >
            {themeMode === 'dark' ? (
              <LightMode sx={{ color: '#ffc107' }} />
            ) : (
              <DarkMode sx={{ color: '#5c6bc0' }} />
            )}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
