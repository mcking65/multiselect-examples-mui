import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
} from '@codesandbox/sandpack-react'
import packageJson from '../package.json'
import labelsSource from './data/labels.js?raw'
import indexCssSource from './index.css?raw'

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

export default function ExampleSandpack({ filePath, sourceCode }) {
  const files = {
    '/App.js': {
      code: `import Example from '.${filePath}'

export default function App() {
  return (
    <div className="sandpack-preview-container">
      <Example />
    </div>
  )
}
`,
      hidden: true,
    },
    [filePath]: {
      code: sourceCode,
      active: true,
    },
    '/data/labels.js': {
      code: labelsSource,
    },
    '/styles.css': {
      code: sandpackStyles,
    },
  }

  return (
    <div className="sandpack-section">
      <SandpackProvider
        template="react"
        theme="light"
        files={files}
        customSetup={{ dependencies: sandpackDependencies }}
        options={{
          visibleFiles: [filePath, '/data/labels.js', '/styles.css'],
          activeFile: filePath,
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
    </div>
  )
}
