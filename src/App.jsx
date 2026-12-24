import ChipSelect from './examples/ChipSelect.jsx'
import DefaultSelect from './examples/DefaultSelect.jsx'
import { getAppUrl } from './navigation.js'

function IndexPage() {
  return (
    <main className="page">
      <h1>MUI Multi-Select Accessibility Examples</h1>
      <p>
        These examples demonstrate how selected values are presented by MUI
        multi-select controls.
      </p>
      <nav aria-label="Examples">
        <ul>
          <li>
            <a href={getAppUrl('default')}>Default MUI multiple Select</a>
          </li>
          <li>
            <a href={getAppUrl('chips')}>
              Customized MUI multiple Select with Chips
            </a>
          </li>
        </ul>
      </nav>
    </main>
  )
}

function App() {
  const example = new URLSearchParams(window.location.search).get('example')

  if (example === 'default') return <DefaultSelect />
  if (example === 'chips') return <ChipSelect />
  return <IndexPage />
}

export default App
