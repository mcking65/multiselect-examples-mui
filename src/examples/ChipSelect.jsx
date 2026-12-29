import ExamplePage from './ExamplePage.jsx'
import { getExampleById } from './examples.js'

export default function ChipSelect() {
  return <ExamplePage example={getExampleById('chips')} />
}
