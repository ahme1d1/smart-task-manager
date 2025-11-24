import { useEffect } from 'react'
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  CircularProgress,
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useGetUsersQuery } from '../../../store'
import type { Task, TaskFormData } from '../../../types'

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').min(3, 'Title must be at least 3 characters'),
  description: z.string().min(1, 'Description is required'),
  assignedUserId: z.number().min(1, 'Please select a user'),
})

interface TaskFormProps {
  task?: Task
  onSubmit: (data: TaskFormData) => void
  onCancel: () => void
}

export function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const { data: users, isLoading: usersLoading } = useGetUsersQuery()

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: task?.title || '',
      description: task?.description || '',
      assignedUserId: task?.assignedUserId || 0,
    },
  })

  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description,
        assignedUserId: task.assignedUserId,
      })
    }
  }, [task, reset])

  const handleFormSubmit = (data: TaskFormData) => {
    onSubmit(data)
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(handleFormSubmit)}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Title"
            fullWidth
            error={!!errors.title}
            helperText={errors.title?.message}
            autoFocus
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Description"
            fullWidth
            multiline
            rows={3}
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        )}
      />

      <Controller
        name="assignedUserId"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth error={!!errors.assignedUserId}>
            <InputLabel>Assign to</InputLabel>
            <Select {...field} label="Assign to" disabled={usersLoading}>
              <MenuItem value={0} disabled>
                {usersLoading ? 'Loading users...' : 'Select a user'}
              </MenuItem>
              {users?.map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name}
                </MenuItem>
              ))}
            </Select>
            {errors.assignedUserId && (
              <FormHelperText>{errors.assignedUserId.message}</FormHelperText>
            )}
          </FormControl>
        )}
      />

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
        <Button variant="outlined" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          disabled={isSubmitting || usersLoading}
          startIcon={isSubmitting ? <CircularProgress size={20} /> : null}
        >
          {task ? 'Update' : 'Create'} Task
        </Button>
      </Box>
    </Box>
  )
}
