import { Card, CardContent, CardActionArea, Typography, Box } from '@mui/material'
import { Email, Business } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import type { User } from '../../../types'

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  const navigate = useNavigate()

  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/users/${user.id}`)}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {user.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Email fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {user.email}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Business fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              {user.company.name}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
