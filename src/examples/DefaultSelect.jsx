import { useEffect } from 'react'
import DescriptionDisclosure from '../DescriptionDisclosure.jsx'
import ExampleSandpack from '../ExampleSandpack.jsx'
import { getAppUrl } from '../navigation.js'
import DefaultSelectExample from './DefaultSelectExample.jsx'
import defaultSelectSource from './DefaultSelectExample.jsx?raw'

export default function DefaultSelect() {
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
            The following  example of an issue label picker is a Material UI multiple select component that implements the
            <a href="https://mui.com/material-ui/react-select/#default">
            default MUI comma-separated rendering of selected options
            </a>.
            The labels shown in the picker have ben chosen to serve as a realistic collection of options where the options vary both in number of words and in the amount and types of punctuation they include.
            Such variability in options creates accessibility barriers when multiple options are presented together in a single value string as is the case with the below example.
          </p>
        </DescriptionDisclosure>
        <h2>Example Issue Label Picker</h2>
        <DefaultSelectExample />
        <h2>Source code</h2>
        <ExampleSandpack
          filePath="/examples/DefaultSelectExample.jsx"
          sourceCode={defaultSelectSource}
        />
      </main>
    </div>
  )
}
