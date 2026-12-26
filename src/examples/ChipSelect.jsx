import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import DescriptionDisclosure from '../DescriptionDisclosure.jsx'
import { issueLabels } from '../data/labels'
import { getAppUrl } from '../navigation.js'

export default function ChipSelect() {
  const [selected, setSelected] = useState(issueLabels)

  useEffect(() => {
    document.title = 'MUI Multi-Select with Chips Example'
  }, [])

  return (
    <div className="page">
      <nav aria-label="Multi-select  Examples" className="example-navigation">
        <a href={getAppUrl()}>Example Index</a>
        <a href={getAppUrl('default')}>Default example</a>
      </nav>
      <main>
        <h1>Customized MUI Multiple Select with Chips</h1>
        <DescriptionDisclosure>
          <p>
            This example uses MUI&apos;s multiple Select with renderValue to
            display each selected value in a separate Chip.
          </p>
        </DescriptionDisclosure>
        <h2>Example</h2>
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
      </main>
    </div>
  )
}
