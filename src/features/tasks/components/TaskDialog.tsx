import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { TaskForm } from './TaskForm'
import type { Task, TaskFormData } from '../../../types'

interface TaskDialogProps {
  open: boolean
  task?: Task
  onClose: () => void
  onSubmit: (data: TaskFormData) => void
}

export function TaskDialog({ open, task, onClose, onSubmit }: TaskDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {task ? 'Edit Task' : 'Create New Task'}
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TaskForm
          task={task}
          onSubmit={onSubmit}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  )
}
