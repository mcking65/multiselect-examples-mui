import { Component } from 'react'
import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
} from '@codesandbox/sandpack-react'
import packageJson from '../package.json'
import labelsSource from './data/labels.js?raw'
import indexCssSource from './index.css?raw'

export class SandpackErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <p className="sandpack-error" role="alert">
          The interactive code editor could not be loaded. The example above is
          still available to use.
        </p>
      )
    }

    return this.props.children
  }
}

const sandpackDependencies = {
  react: packageJson.dependencies.react,
  'react-dom': packageJson.dependencies['react-dom'],
  '@mui/material': packageJson.dependencies['@mui/material'],
  '@emotion/react': packageJson.dependencies['@emotion/react'],
  '@emotion/styled': packageJson.dependencies['@emotion/styled'],
}

const sandpackStyles = `${indexCssSource}
body {
  min-width: 0;
  min-height: auto;
}

.sandpack-preview-container {
  padding: 24px 16px;
}
`

export default function ExampleSandpack({
  filePath,
  sourceCode,
  appCode,
  activeFile = filePath,
  showAppFile = false,
}) {
  const resolvedAppCode =
    appCode ??
    `import Example from '.${filePath}'

export default function App() {
  return (
    <div className="sandpack-preview-container">
      <Example />
    </div>
  )
}
`
  const files = {
    '/App.js': {
      code: resolvedAppCode,
      hidden: !showAppFile,
      ...(activeFile === '/App.js' ? { active: true } : {}),
    },
    [filePath]: {
      code: sourceCode,
      ...(activeFile === filePath ? { active: true } : {}),
    },
    '/data/labels.js': {
      code: labelsSource,
    },
    '/styles.css': {
      code: sandpackStyles,
    },
  }
  const visibleFiles = showAppFile
    ? ['/App.js', filePath, '/data/labels.js', '/styles.css']
    : [filePath, '/data/labels.js', '/styles.css']

  return (
    <div className="sandpack-section">
      <SandpackErrorBoundary>
        <SandpackProvider
          template="react"
          theme="light"
          files={files}
          customSetup={{ dependencies: sandpackDependencies }}
          options={{
            visibleFiles,
            activeFile,
            autorun: true,
            autoReload: true,
            recompileMode: 'delayed',
            recompileDelay: 300,
          }}
        >
          <SandpackLayout>
            <SandpackCodeEditor
              showTabs
              showLineNumbers
              showInlineErrors
              wrapContent
            />
            <SandpackPreview
              showOpenInCodeSandbox={false}
              showRefreshButton
            />
          </SandpackLayout>
        </SandpackProvider>
      </SandpackErrorBoundary>
    </div>
  )
}
