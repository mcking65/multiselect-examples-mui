import {
  initialIssueLabels,
  initialPeopleFamilyNameFirst,
  initialPeopleGivenNameFirst,
  issueLabels,
  peopleFamilyNameFirst,
  peopleGivenNameFirst,
} from '../data/labels.js'

export const examples = [
  {
    id: 'default',
    name: 'Default 1',
    variant: 'default',
    indexLabel: 'Default 1: Default MUI multiple Select (Issue labels)',
    title: 'Default 1: MUI Multiple Select',
    documentTitle: 'Default 1 - MUI Multi-Select Example',
    exampleHeading: 'Example Issue Label Picker',
    label: 'Issue labels',
    optionsKey: 'issueLabels',
    options: issueLabels,
    initialSelectedKey: 'initialIssueLabels',
    initialSelected: initialIssueLabels,
    isOriginal: true,
  },
  {
    id: 'default2',
    name: 'Default 2',
    variant: 'default',
    indexLabel: 'Default 2: Default MUI multiple Select (People, given name first)',
    title: 'Default 2: MUI Multiple Select',
    documentTitle: 'Default 2 - MUI Multi-Select Example',
    exampleHeading: 'Example People Picker (Given Name First)',
    label: 'People',
    optionsKey: 'peopleGivenNameFirst',
    options: peopleGivenNameFirst,
    initialSelectedKey: 'initialPeopleGivenNameFirst',
    initialSelected: initialPeopleGivenNameFirst,
  },
  {
    id: 'default3',
    name: 'Default 3',
    variant: 'default',
    indexLabel: 'Default 3: Default MUI multiple Select (People, family name first)',
    title: 'Default 3: MUI Multiple Select',
    documentTitle: 'Default 3 - MUI Multi-Select Example',
    exampleHeading: 'Example People Picker (Family Name First)',
    label: 'People',
    optionsKey: 'peopleFamilyNameFirst',
    options: peopleFamilyNameFirst,
    initialSelectedKey: 'initialPeopleFamilyNameFirst',
    initialSelected: initialPeopleFamilyNameFirst,
  },
  {
    id: 'chips',
    name: 'Chips 1',
    variant: 'chips',
    indexLabel: 'Chips 1: Customized MUI multiple Select with Chips (Issue labels)',
    title: 'Chips 1: Customized MUI Multiple Select with Chips',
    documentTitle: 'Chips 1 - MUI Multi-Select with Chips Example',
    exampleHeading: 'Example issue label picker with chips',
    label: 'Issue labels',
    optionsKey: 'issueLabels',
    options: issueLabels,
    initialSelectedKey: 'initialIssueLabels',
    initialSelected: initialIssueLabels,
    isOriginal: true,
  },
  {
    id: 'chips2',
    name: 'Chips 2',
    variant: 'chips',
    indexLabel: 'Chips 2: Customized MUI multiple Select with Chips (People, given name first)',
    title: 'Chips 2: Customized MUI Multiple Select with Chips',
    documentTitle: 'Chips 2 - MUI Multi-Select with Chips Example',
    exampleHeading: 'Example people picker with chips (given name first)',
    label: 'People',
    optionsKey: 'peopleGivenNameFirst',
    options: peopleGivenNameFirst,
    initialSelectedKey: 'initialPeopleGivenNameFirst',
    initialSelected: initialPeopleGivenNameFirst,
  },
  {
    id: 'chips3',
    name: 'Chips 3',
    variant: 'chips',
    indexLabel: 'Chips 3: Customized MUI multiple Select with Chips (People, family name first)',
    title: 'Chips 3: Customized MUI Multiple Select with Chips',
    documentTitle: 'Chips 3 - MUI Multi-Select with Chips Example',
    exampleHeading: 'Example people picker with chips (family name first)',
    label: 'People',
    optionsKey: 'peopleFamilyNameFirst',
    options: peopleFamilyNameFirst,
    initialSelectedKey: 'initialPeopleFamilyNameFirst',
    initialSelected: initialPeopleFamilyNameFirst,
  },
]

export function getExampleById(id) {
  return examples.find((example) => example.id === id)
}

export function getExampleComponentInfo(example) {
  if (example.variant === 'chips') {
    return {
      componentName: 'ChipSelectExample',
      filePath: '/examples/ChipSelectExample.jsx',
    }
  }

  return {
    componentName: 'DefaultSelectExample',
    filePath: '/examples/DefaultSelectExample.jsx',
  }
}

export function buildExampleAppCode(example) {
  const { componentName, filePath } = getExampleComponentInfo(example)

  if (example.isOriginal) {
    return `import ${componentName} from '.${filePath}'

export default function App() {
  return (
    <div className="sandpack-preview-container">
      <${componentName} />
    </div>
  )
}
`
  }

  return `import ${componentName} from '.${filePath}'
import { ${example.initialSelectedKey}, ${example.optionsKey} } from './data/labels.js'

export default function App() {
  return (
    <div className="sandpack-preview-container">
      <${componentName}
        idPrefix="${example.id}"
        label="${example.label}"
        options={${example.optionsKey}}
        initialSelected={${example.initialSelectedKey}}
      />
    </div>
  )
}
`
}
