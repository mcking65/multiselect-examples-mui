import { useState } from 'react'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { initialIssueLabels, issueLabels } from '../data/labels.js'

export default function ChipSelectExample({
  idPrefix = 'chips',
  label = 'Issue labels',
  options = issueLabels,
  initialSelected = initialIssueLabels,
}) {
  const [selected, setSelected] = useState(initialSelected)
  const labelId = `${idPrefix}-label`
  const selectId = `${idPrefix}-select`

  return (
    <FormControl className="select-control">
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select
        labelId={labelId}
        id={selectId}
        multiple
        value={selected}
        label={label}
        onChange={(event) => setSelected(event.target.value)}
        renderValue={(values) => (
          <Box className="chip-values">
            {values.map((value) => (
              <Chip key={value} label={value} />
            ))}
          </Box>
        )}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
