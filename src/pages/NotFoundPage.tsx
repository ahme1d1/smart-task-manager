import { Box, Container, Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <Container maxWidth="md">
      <Box
        className="flex flex-col items-center justify-center min-h-screen gap-4"
        sx={{ py: 4 }}
      >
        <ErrorOutlineIcon sx={{ fontSize: 64, color: 'error.main' }} />
        <Typography variant="h3" component="h1" className="text-center font-bold">
          404
        </Typography>
        <Typography variant="h5" color="text.secondary" className="text-center">
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" className="text-center">
          The page you're looking for doesn't exist or has been moved.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
          className="mt-4"
        >
          Go Home
        </Button>
      </Box>
    </Container>
  )
}
