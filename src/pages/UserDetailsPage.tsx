import { Container, Box, Button } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import { useParams, useNavigate } from 'react-router-dom'
import { UserDetails } from '../features/users'
import { useGetUserByIdQuery } from '../store'

export function UserDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const userId = parseInt(id || '0', 10)

  const { data: user, isLoading, error } = useGetUserByIdQuery(userId, {
    skip: !userId,
  })

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/users')}
        >
          Back to Users
        </Button>
      </Box>

      <UserDetails user={user} isLoading={isLoading} error={error} />
    </Container>
  )
}
