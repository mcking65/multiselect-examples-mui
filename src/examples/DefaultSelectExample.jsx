import { useState } from 'react'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { initialIssueLabels, issueLabels } from '../data/labels.js'

export default function DefaultSelectExample({
  idPrefix = 'default',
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
