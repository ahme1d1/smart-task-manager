import {
  Box,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material'
import {
  useAppDispatch,
  useAppSelector,
  setFilter,
  setUserFilter,
  useGetUsersQuery,
} from '../../../store'
import type { TaskFilter } from '../../../types'

export function TaskFilters() {
  const dispatch = useAppDispatch()
  const { filter, userFilter } = useAppSelector((state) => state.tasks)
  const { data: users } = useGetUsersQuery()

  const handleFilterChange = (_: React.SyntheticEvent, newValue: TaskFilter) => {
    dispatch(setFilter(newValue))
  }

  const handleUserFilterChange = (userId: number | '') => {
    dispatch(setUserFilter(userId === '' ? null : userId))
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        alignItems: { xs: 'stretch', sm: 'center' },
        mb: 3,
      }}
    >
      <Tabs
        value={filter}
        onChange={handleFilterChange}
        sx={{ minWidth: { sm: 300 } }}
      >
        <Tab label="All" value="all" />
        <Tab label="Active" value="active" />
        <Tab label="Completed" value="completed" />
      </Tabs>

      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Filter by User</InputLabel>
        <Select
          value={userFilter ?? ''}
          label="Filter by User"
          onChange={(e) => handleUserFilterChange(e.target.value as number | '')}
        >
          <MenuItem value="">All Users</MenuItem>
          {users?.map((user) => (
            <MenuItem key={user.id} value={user.id}>
              {user.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  )
}
