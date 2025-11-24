import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  IconButton,
  Box,
  Chip,
} from '@mui/material'
import { Edit, Delete, Person } from '@mui/icons-material'
import { useAppDispatch, toggleComplete } from '../../../store'
import type { Task } from '../../../types'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const dispatch = useAppDispatch()

  const handleToggle = () => {
    dispatch(toggleComplete(task.id))
  }

  return (
    <Card
      sx={{
        opacity: task.completed ? 0.7 : 1,
        transition: 'opacity 0.3s',
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
          <Checkbox
            checked={task.completed}
            onChange={handleToggle}
            sx={{ mt: -1, ml: -1 }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              sx={{
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? 'text.secondary' : 'text.primary',
              }}
            >
              {task.title}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 1,
                textDecoration: task.completed ? 'line-through' : 'none',
              }}
            >
              {task.description}
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                icon={<Person />}
                label={`Assigned to: ${task.assignedUserName}`}
                size="small"
                variant="outlined"
              />
              <Chip
                label={task.completed ? 'Completed' : 'Active'}
                size="small"
                color={task.completed ? 'success' : 'primary'}
              />
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              size="small"
              onClick={() => onEdit(task)}
              color="primary"
            >
              <Edit />
            </IconButton>
            <IconButton
              size="small"
              onClick={() => onDelete(task.id)}
              color="error"
            >
              <Delete />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}
