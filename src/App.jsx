import ExamplePage from './examples/ExamplePage.jsx'
import { examples, getExampleById } from './examples/examples.js'
import { getAppUrl } from './navigation.js'

function IndexPage() {
  return (
    <main className="page">
      <h1>MUI Multi-Select Examples</h1>
      <p>
        These examples demonstrate how selected values are presented by MUI
        multi-select controls.
      </p>
      <ul>
        {examples.map((example) => (
          <li key={example.id}>
            <a href={getAppUrl(example.id)}>{example.indexLabel}</a>
          </li>
        ))}
      </ul>
    </main>
  )
}

function App() {
  const exampleId = new URLSearchParams(window.location.search).get('example')
  const example = getExampleById(exampleId)

  if (example) return <ExamplePage example={example} />
  return <IndexPage />
}

export default App
