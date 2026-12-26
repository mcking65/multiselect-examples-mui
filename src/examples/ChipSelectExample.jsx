import { useState } from 'react'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { issueLabels } from '../data/labels.js'

export default function ChipSelectExample() {
  const [selected, setSelected] = useState(issueLabels)

  return (
    <FormControl className="select-control">
      <InputLabel id="chips-label">Issue labels</InputLabel>
      <Select
        labelId="chips-label"
        id="chips-select"
        multiple
        value={selected}
        label="Issue labels"
        onChange={(event) => setSelected(event.target.value)}
        renderValue={(values) => (
          <Box className="chip-values">
            {values.map((value) => (
              <Chip key={value} label={value} />
            ))}
          </Box>
        )}
      >
        {issueLabels.map((label) => (
          <MenuItem key={label} value={label}>
            {label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
