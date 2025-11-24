import { useState } from 'react'
import { Box, Container, Typography, Button } from '@mui/material'
import { Add, Assignment } from '@mui/icons-material'
import { v4 as uuidv4 } from 'uuid'
import {
  TaskFilters,
  TaskSearch,
  TaskList,
  TaskDialog,
  DeleteConfirmDialog,
} from '../features/tasks'
import {
  useAppDispatch,
  addTask,
  updateTask,
  deleteTask,
  useGetUsersQuery,
} from '../store'
import type { Task, TaskFormData } from '../types'

export function TasksPage() {
  const dispatch = useAppDispatch()
  const { data: users } = useGetUsersQuery()

  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null)

  const handleCreateClick = () => {
    setEditingTask(undefined)
    setDialogOpen(true)
  }

  const handleEditClick = (task: Task) => {
    setEditingTask(task)
    setDialogOpen(true)
  }

  const handleDeleteClick = (taskId: string) => {
    setDeletingTaskId(taskId)
    setDeleteDialogOpen(true)
  }

  const handleDialogClose = () => {
    setDialogOpen(false)
    setEditingTask(undefined)
  }

  const handleFormSubmit = (data: TaskFormData) => {
    const user = users?.find((u) => u.id === data.assignedUserId)

    if (editingTask) {
      // Update existing task
      dispatch(
        updateTask({
          ...editingTask,
          title: data.title,
          description: data.description,
          assignedUserId: data.assignedUserId,
          assignedUserName: user?.name || 'Unknown',
        })
      )
    } else {
      // Create new task
      const newTask: Task = {
        id: uuidv4(),
        title: data.title,
        description: data.description,
        assignedUserId: data.assignedUserId,
        assignedUserName: user?.name || 'Unknown',
        completed: false,
        createdAt: new Date().toISOString(),
      }
      dispatch(addTask(newTask))
    }

    handleDialogClose()
  }

  const handleDeleteConfirm = () => {
    if (deletingTaskId) {
      dispatch(deleteTask(deletingTaskId))
    }
    setDeleteDialogOpen(false)
    setDeletingTaskId(null)
  }

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false)
    setDeletingTaskId(null)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Assignment color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Tasks
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateClick}
        >
          Add Task
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TaskSearch />
      </Box>

      <TaskFilters />

      <TaskList onEdit={handleEditClick} onDelete={handleDeleteClick} />

      <TaskDialog
        open={dialogOpen}
        task={editingTask}
        onClose={handleDialogClose}
        onSubmit={handleFormSubmit}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />
    </Container>
  )
}
