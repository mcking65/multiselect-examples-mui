import { useState } from 'react'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { issueLabels } from '../data/labels.js'

export default function DefaultSelectExample() {
  const [selected, setSelected] = useState(issueLabels)

  return (
    <FormControl className="select-control">
      <InputLabel id="default-label">Issue labels</InputLabel>
      <Select
        labelId="default-label"
        id="default-select"
        multiple
        value={selected}
        label="Issue labels"
        onChange={(event) => setSelected(event.target.value)}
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
