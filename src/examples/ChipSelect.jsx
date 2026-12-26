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
            This example uses MUI&apos;s multiple Select with renderValue to
            display each selected value in a separate Chip.
          </p>
        </DescriptionDisclosure>
        <h2>Example</h2>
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
