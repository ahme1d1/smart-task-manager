import {
  Paper,
  Typography,
  Box,
  Divider,
  Skeleton,
  Alert,
} from '@mui/material'
import {
  Email,
  Phone,
  Language,
  Business,
  LocationOn,
} from '@mui/icons-material'
import type { User } from '../../../types'

interface UserDetailsProps {
  user?: User
  isLoading?: boolean
  error?: unknown
}

export function UserDetails({ user, isLoading, error }: UserDetailsProps) {
  if (isLoading) {
    return (
      <Paper sx={{ p: 3 }}>
        <Skeleton variant="text" width="60%" height={40} />
        <Skeleton variant="text" width="40%" />
        <Divider sx={{ my: 2 }} />
        <Skeleton variant="rectangular" height={200} />
      </Paper>
    )
  }

  if (error) {
    return (
      <Alert severity="error">
        Failed to load user details. Please try again later.
      </Alert>
    )
  }

  if (!user) {
    return (
      <Alert severity="warning">
        User not found.
      </Alert>
    )
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        {user.name}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        @{user.username}
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Email color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Email
            </Typography>
            <Typography>{user.email}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Phone color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Phone
            </Typography>
            <Typography>{user.phone}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Language color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Website
            </Typography>
            <Typography>{user.website}</Typography>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <LocationOn color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Address
            </Typography>
            <Typography>
              {user.address.street}, {user.address.suite}
            </Typography>
            <Typography>
              {user.address.city}, {user.address.zipcode}
            </Typography>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Business color="primary" />
          <Box>
            <Typography variant="body2" color="text.secondary">
              Company
            </Typography>
            <Typography variant="subtitle1">{user.company.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {user.company.catchPhrase}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
              {user.company.bs}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Paper>
  )
}
