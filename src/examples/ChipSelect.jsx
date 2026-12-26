import { useEffect } from 'react'
import DescriptionDisclosure from '../DescriptionDisclosure.jsx'
import ExampleSandpack from '../ExampleSandpack.jsx'
import { getAppUrl } from '../navigation.js'
import ChipSelectExample from './ChipSelectExample.jsx'
import chipSelectSource from './ChipSelectExample.jsx?raw'

export default function ChipSelect() {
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
            The following  example of an issue label picker is a Material UI multiple select component that customizes rendering of the value as
            <a href="https://mui.com/material-ui/react-select/#chip">
            chips with MUI renderValue
            </a>.
            Like in the
            <a href={getAppUrl('default')}>example that uses the default rendering</a>,
            multiple selected options are presented to AT users as a single value string.
            However, in this example where each selected option is a visually distinct chip, the options within the value string exposed to AT are separated by space  characters instead of commas.
            Consequently, it is not possible for screen reader users to discern the value of the select without expanding it and reading through all available options.
          </p>
          <p>
            The labels shown in the picker have ben chosen to serve as a realistic collection of options where the options vary both in number of words and in the amount and types of punctuation they include.
          </p>
        </DescriptionDisclosure>
        <h2>Example issue label picker with chips</h2>
        <ChipSelectExample />
        <h2>Source code</h2>
        <ExampleSandpack
          filePath="/examples/ChipSelectExample.jsx"
          sourceCode={chipSelectSource}
        />
      </main>
    </div>
  )
}
