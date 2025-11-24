import { TextField, InputAdornment } from '@mui/material'
import { Search } from '@mui/icons-material'
import { useAppDispatch, useAppSelector, setSearchQuery } from '../../../store'

export function TaskSearch() {
  const dispatch = useAppDispatch()
  const searchQuery = useAppSelector((state) => state.tasks.searchQuery)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(e.target.value))
  }

  return (
    <TextField
      placeholder="Search tasks..."
      value={searchQuery}
      onChange={handleSearch}
      size="small"
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search />
          </InputAdornment>
        ),
      }}
      sx={{ maxWidth: 400 }}
    />
  )
}
