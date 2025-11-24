import { Container, Typography, Box } from '@mui/material'
import { People } from '@mui/icons-material'
import { UserList } from '../features/users'

export function UsersPage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <People color="primary" sx={{ fontSize: 32 }} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Users
        </Typography>
      </Box>

      <UserList />
    </Container>
  )
}
