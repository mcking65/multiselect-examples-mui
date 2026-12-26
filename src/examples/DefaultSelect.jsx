import { useEffect, useState } from 'react'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import DescriptionDisclosure from '../DescriptionDisclosure.jsx'
import { issueLabels } from '../data/labels'
import { getAppUrl } from '../navigation.js'

export default function DefaultSelect() {
  const [selected, setSelected] = useState(issueLabels)

  useEffect(() => {
    document.title = 'Default MUI Multi-Select Example'
  }, [])

  return (
    <div className="page">
      <nav aria-label="Multi-select Examples" className="example-navigation">
        <a href={getAppUrl()}>Example Index</a>
        <a href={getAppUrl('chips')}>Chips example</a>
      </nav>
      <main>
        <h1>Default MUI Multiple Select</h1>
        <DescriptionDisclosure>
          <p>
            This example uses MUI&apos;s standard multiple Select and its
            default comma-separated rendering of selected values.
          </p>
        </DescriptionDisclosure>
        <h2>Example</h2>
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
      </main>
    </div>
  )
}
