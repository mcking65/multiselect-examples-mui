import ExamplePage from './ExamplePage.jsx'
import { getExampleById } from './examples.js'

export default function DefaultSelect() {
  return <ExamplePage example={getExampleById('default')} />
}
