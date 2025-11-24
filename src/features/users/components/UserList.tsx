import { Box, Typography, Alert } from '@mui/material'
import { UserTable } from './UserTable'
import { useGetUsersQuery } from '../../../store'

export function UserList() {
  const { data: users, isLoading, error } = useGetUsersQuery()

  if (error) {
    return (
      <Alert severity="error">
        Failed to load users. Please try again later.
      </Alert>
    )
  }

  if (!isLoading && (!users || users.length === 0)) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No users found
        </Typography>
      </Box>
    )
  }

  return <UserTable users={users || []} isLoading={isLoading} />
}
