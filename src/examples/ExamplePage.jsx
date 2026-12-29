import { useEffect } from 'react'
import DescriptionDisclosure from '../DescriptionDisclosure.jsx'
import ExampleSandpack from '../ExampleSandpack.jsx'
import { getAppUrl } from '../navigation.js'
import ChipSelectExample from './ChipSelectExample.jsx'
import chipSelectSource from './ChipSelectExample.jsx?raw'
import DefaultSelectExample from './DefaultSelectExample.jsx'
import defaultSelectSource from './DefaultSelectExample.jsx?raw'
import {
  buildExampleAppCode,
  examples,
  getExampleComponentInfo,
} from './examples.js'

function ExampleDescription({ id }) {
  switch (id) {
    case 'default':
      return (
        <>
          <p>
            The following example of an issue label picker is a Material UI
            multiple select component that implements the{' '}
            <a href="https://mui.com/material-ui/react-select/#default">
              default MUI comma-separated rendering of selected options
            </a>
            . The labels shown in the picker have been chosen to serve as a
            realistic collection of options where the options vary both in
            number of words and in the amount and types of punctuation they
            include. Such variability in options creates accessibility barriers
            when multiple options are presented together in a single value
            string as is the case with the below example.
          </p>
          <p>
            The list contains 20 labels ordered alphabetically ignoring case,
            with the original five labels from{' '}
            <a href="https://github.com/microsoft/react-native-windows/issues/9391">
              Microsoft React Native Windows issue 9391
            </a>{' '}
            initially selected in their relative order within the list and the
            15 additional labels drawn from the{' '}
            <a href="https://github.com/microsoft/react-native-windows/labels">
              Microsoft React Native Windows repository labels
            </a>
            .
          </p>
        </>
      )
    case 'default2':
      return (
        <p>
          This example uses MUI&apos;s{' '}
          <a href="https://mui.com/material-ui/react-select/#default">
            default comma-separated rendering of selected options
          </a>
          . The 15 options are people&apos;s names presented with the given name
          first (with single-word names unchanged), ordered by cartoon show and
          then by given name. Three options are initially selected in their
          relative order within the list.
        </p>
      )
    case 'default3':
      return (
        <p>
          This example uses MUI&apos;s{' '}
          <a href="https://mui.com/material-ui/react-select/#default">
            default comma-separated rendering of selected options
          </a>
          . The 15 options are people&apos;s names presented with the family
          name first, with a comma separating the family name from the given
          name (and no comma in single-word names), ordered by cartoon show and
          then by given name. Three options are initially selected in their
          relative order within the list. Because selected options are also
          separated by commas in the displayed value, it is ambiguous where each
          name begins and ends.
        </p>
      )
    case 'chips':
      return (
        <>
          <p>
            The following example of an issue label picker is a Material UI
            multiple select component that customizes rendering of the value as{' '}
            <a href="https://mui.com/material-ui/react-select/#chip">
              chips with MUI renderValue
            </a>
            . Like in the{' '}
            <a href={getAppUrl('default')}>
              example that uses the default rendering
            </a>
            , multiple selected options are presented to AT users as a single
            value string. However, in this example where each selected option is
            a visually distinct chip, the options within the value string
            exposed to AT are separated by space characters instead of commas.
            Consequently, it is not possible for screen reader users to discern
            the value of the select without expanding it and reading through all
            available options.
          </p>
          <p>
            The list contains 20 labels ordered alphabetically ignoring case,
            with the original five labels from{' '}
            <a href="https://github.com/microsoft/react-native-windows/issues/9391">
              Microsoft React Native Windows issue 9391
            </a>{' '}
            initially selected in their relative order within the list and the
            15 additional labels drawn from the{' '}
            <a href="https://github.com/microsoft/react-native-windows/labels">
              Microsoft React Native Windows repository labels
            </a>
            .
          </p>
        </>
      )
    case 'chips2':
      return (
        <p>
          This example customizes rendering of the value as{' '}
          <a href="https://mui.com/material-ui/react-select/#chip">
            chips with MUI renderValue
          </a>
          . The 15 options are people&apos;s names presented with the given name
          first (with single-word names unchanged), ordered by cartoon show and
          then by given name. Three options are initially selected in their
          relative order within the list. Like in{' '}
          <a href={getAppUrl('default2')}>Default 2</a>, multiple selected
          options are exposed to AT users as a single value string, separated by
          space characters instead of commas.
        </p>
      )
    case 'chips3':
      return (
        <p>
          This example customizes rendering of the value as{' '}
          <a href="https://mui.com/material-ui/react-select/#chip">
            chips with MUI renderValue
          </a>
          . The 15 options are people&apos;s names presented with the family
          name first, with a comma separating the family name from the given
          name (and no comma in single-word names), ordered by cartoon show and
          then by given name. Three options are initially selected in their
          relative order within the list. Each chip visually separates the full
          name including its comma, while the value string exposed to AT users
          separates the options with space characters.
        </p>
      )
    default:
      return null
  }
}

export default function ExamplePage({ example }) {
  useEffect(() => {
    document.title = example.documentTitle
  }, [example.documentTitle])

  const { filePath } = getExampleComponentInfo(example)
  const isChips = example.variant === 'chips'
  const ExampleComponent = isChips ? ChipSelectExample : DefaultSelectExample
  const sourceCode = isChips ? chipSelectSource : defaultSelectSource
  const showAppFile = !example.isOriginal

  return (
    <div className="page">
      <nav aria-label="Multi-select Examples" className="example-navigation">
        <a href={getAppUrl()}>Example Index</a>
        {examples.map((item) => (
          <a
            key={item.id}
            href={getAppUrl(item.id)}
            aria-current={item.id === example.id ? 'page' : undefined}
          >
            {item.name}
          </a>
        ))}
      </nav>
      <main>
        <h1>{example.title}</h1>
        <DescriptionDisclosure>
          <ExampleDescription id={example.id} />
        </DescriptionDisclosure>
        <h2>{example.exampleHeading}</h2>
        <ExampleComponent
          idPrefix={example.id}
          label={example.label}
          options={example.options}
          initialSelected={example.initialSelected}
        />
        <h2>Source code</h2>
        <ExampleSandpack
          filePath={filePath}
          sourceCode={sourceCode}
          appCode={buildExampleAppCode(example)}
          activeFile={showAppFile ? '/App.js' : filePath}
          showAppFile={showAppFile}
        />
      </main>
    </div>
  )
}
