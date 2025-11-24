import { useMemo } from 'react'
import {
  Box,
  Typography,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material'
import { TaskCard } from './TaskCard'
import {
  useAppDispatch,
  useAppSelector,
  setCurrentPage,
  setItemsPerPage,
} from '../../../store'
import type { Task } from '../../../types'

interface TaskListProps {
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export function TaskList({ onEdit, onDelete }: TaskListProps) {
  const dispatch = useAppDispatch()
  const { tasks, filter, userFilter, searchQuery, currentPage, itemsPerPage } =
    useAppSelector((state) => state.tasks)

  // Filter and search tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks]

    // Filter by status
    if (filter === 'active') {
      result = result.filter((task) => !task.completed)
    } else if (filter === 'completed') {
      result = result.filter((task) => task.completed)
    }

    // Filter by user
    if (userFilter !== null) {
      result = result.filter((task) => task.assignedUserId === userFilter)
    }

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      )
    }

    // Sort by creation date (newest first)
    result.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return result
  }, [tasks, filter, userFilter, searchQuery])

  // Pagination
  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage)
  const paginatedTasks = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredTasks.slice(start, start + itemsPerPage)
  }, [filteredTasks, currentPage, itemsPerPage])

  const handlePageChange = (_: React.ChangeEvent<unknown>, page: number) => {
    dispatch(setCurrentPage(page))
  }

  const handleItemsPerPageChange = (value: number) => {
    dispatch(setItemsPerPage(value))
  }

  if (tasks.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No tasks yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create your first task to get started!
        </Typography>
      </Box>
    )
  }

  if (filteredTasks.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          No tasks found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your filters or search query
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {paginatedTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </Box>

      {totalPages > 1 && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Per page</InputLabel>
            <Select
              value={itemsPerPage}
              label="Per page"
              onChange={(e) => handleItemsPerPageChange(e.target.value as number)}
            >
              <MenuItem value={5}>5</MenuItem>
              <MenuItem value={10}>10</MenuItem>
              <MenuItem value={20}>20</MenuItem>
            </Select>
          </FormControl>

          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
          />

          <Typography variant="body2" color="text.secondary">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
          </Typography>
        </Box>
      )}
    </Box>
  )
}
