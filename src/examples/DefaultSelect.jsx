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
            This example uses MUI&apos;s standard multiple Select and its
            default comma-separated rendering of selected values.
          </p>
        </DescriptionDisclosure>
        <h2>Example</h2>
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
