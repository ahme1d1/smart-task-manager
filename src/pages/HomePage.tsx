import { Box, Container, Typography, Button } from '@mui/material'
import TaskAltIcon from '@mui/icons-material/TaskAlt'

export function HomePage() {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 64px)',
          gap: 2,
          py: 4,
        }}
      >
        <TaskAltIcon sx={{ fontSize: 64, color: 'primary.main' }} />
        <Typography variant="h3" component="h1" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
          Smart Task Manager
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
          Organize your tasks efficiently and boost your productivity
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <Button variant="contained" size="large">
            Get Started
          </Button>
          <Button variant="outlined" size="large">
            Learn More
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
