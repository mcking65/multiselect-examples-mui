import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, describe, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let server
let DefaultSelect
let ChipSelect
let ExamplePage
let examples
let SandpackErrorBoundary
let defaultSelectRaw
let chipSelectRaw
let labelsRaw
let indexCssRaw

before(async () => {
  server = await createServer({
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    logLevel: 'error',
  })
  ;({ default: DefaultSelect } = await server.ssrLoadModule(
    '/src/examples/DefaultSelect.jsx',
  ))
  ;({ default: ChipSelect } = await server.ssrLoadModule(
    '/src/examples/ChipSelect.jsx',
  ))
  ;({ default: ExamplePage } = await server.ssrLoadModule(
    '/src/examples/ExamplePage.jsx',
  ))
  ;({ examples } = await server.ssrLoadModule('/src/examples/examples.js'))
  ;({ SandpackErrorBoundary } = await server.ssrLoadModule(
    '/src/ExampleSandpack.jsx',
  ))
  ;({ default: defaultSelectRaw } = await server.ssrLoadModule(
    '/src/examples/DefaultSelectExample.jsx?raw',
  ))
  ;({ default: chipSelectRaw } = await server.ssrLoadModule(
    '/src/examples/ChipSelectExample.jsx?raw',
  ))
  ;({ default: labelsRaw } = await server.ssrLoadModule('/src/data/labels.js?raw'))
  ;({ default: indexCssRaw } = await server.ssrLoadModule('/src/index.css?raw'))
})

after(async () => {
  await server?.close()
})

describe('Sandpack source code integration', () => {
  test('raw imports match repository source files', async () => {
    const [defaultFile, chipFile, labelsFile, indexCssFile] = await Promise.all(
      [
        readFile(
          new URL('./examples/DefaultSelectExample.jsx', import.meta.url),
          'utf8',
        ),
        readFile(
          new URL('./examples/ChipSelectExample.jsx', import.meta.url),
          'utf8',
        ),
        readFile(new URL('./data/labels.js', import.meta.url), 'utf8'),
        readFile(new URL('./index.css', import.meta.url), 'utf8'),
      ],
    )

    assert.equal(defaultSelectRaw, defaultFile)
    assert.equal(chipSelectRaw, chipFile)
    assert.equal(labelsRaw, labelsFile)
    assert.equal(indexCssRaw, indexCssFile)
  })

  test('DefaultSelect embeds its own source code editor and preview', () => {
    const html = renderToStaticMarkup(createElement(DefaultSelect))
    const sandpackStart = html.indexOf('<h2>Source code</h2>')
    assert.notEqual(sandpackStart, -1)

    const sandpackHtml = html.slice(sandpackStart)
    assert.match(sandpackHtml, /class="sandpack-section"/)
    assert.match(
      sandpackHtml,
      /aria-label="Code Editor for DefaultSelectExample\.jsx"/,
    )
    assert.match(sandpackHtml, /title="\/examples\/DefaultSelectExample\.jsx"/)
    assert.match(sandpackHtml, /title="\/data\/labels\.js"/)
    assert.match(sandpackHtml, /title="\/styles\.css"/)
    assert.match(sandpackHtml, /<iframe[^>]*title="Sandpack Preview"/)
    assert.ok(sandpackHtml.includes('DefaultSelectExample'))
    assert.ok(sandpackHtml.includes('initialIssueLabels'))
    assert.ok(sandpackHtml.includes('Issue labels'))
    assert.ok(!sandpackHtml.includes('ChipSelectExample'))
  })

  test('ChipSelect embeds its own source code editor and preview', () => {
    const html = renderToStaticMarkup(createElement(ChipSelect))
    const sandpackStart = html.indexOf('<h2>Source code</h2>')
    assert.notEqual(sandpackStart, -1)

    const sandpackHtml = html.slice(sandpackStart)
    assert.match(sandpackHtml, /class="sandpack-section"/)
    assert.match(
      sandpackHtml,
      /aria-label="Code Editor for ChipSelectExample\.jsx"/,
    )
    assert.match(sandpackHtml, /title="\/examples\/ChipSelectExample\.jsx"/)
    assert.match(sandpackHtml, /title="\/data\/labels\.js"/)
    assert.match(sandpackHtml, /title="\/styles\.css"/)
    assert.match(sandpackHtml, /<iframe[^>]*title="Sandpack Preview"/)
    assert.ok(sandpackHtml.includes('ChipSelectExample'))
    assert.ok(sandpackHtml.includes('initialIssueLabels'))
    assert.ok(sandpackHtml.includes('Issue labels'))
    assert.ok(sandpackHtml.includes('renderValue'))
    assert.ok(!sandpackHtml.includes('DefaultSelectExample'))
  })

  for (const id of ['default2', 'default3', 'chips2', 'chips3']) {
    test(`${id} opens Sandpack on App.js configured for that example`, () => {
      const example = examples.find((item) => item.id === id)
      const html = renderToStaticMarkup(createElement(ExamplePage, { example }))
      const sandpackStart = html.indexOf('<h2>Source code</h2>')
      assert.notEqual(sandpackStart, -1)

      const sandpackHtml = html.slice(sandpackStart)
      const expectedComponent =
        example.variant === 'chips'
          ? 'ChipSelectExample'
          : 'DefaultSelectExample'
      const expectedFile = `/examples/${expectedComponent}.jsx`

      assert.match(sandpackHtml, /aria-label="Code Editor for App\.js"/)
      assert.match(sandpackHtml, /title="\/App\.js"/)
      assert.ok(sandpackHtml.includes(`title="${expectedFile}"`))
      assert.match(sandpackHtml, /title="\/data\/labels\.js"/)
      assert.match(sandpackHtml, /title="\/styles\.css"/)
      assert.match(sandpackHtml, /<iframe[^>]*title="Sandpack Preview"/)
      assert.ok(sandpackHtml.includes(expectedComponent))
      assert.ok(sandpackHtml.includes(example.optionsKey))
      assert.ok(sandpackHtml.includes(example.initialSelectedKey))
      assert.ok(sandpackHtml.includes(`&quot;${example.label}&quot;`))
      assert.ok(sandpackHtml.includes(`&quot;${example.id}&quot;`))
    })
  }

  test('SandpackErrorBoundary renders children normally and an alert on error', () => {
    const childHtml = renderToStaticMarkup(
      createElement(
        SandpackErrorBoundary,
        null,
        createElement('div', null, 'Sandpack content'),
      ),
    )
    assert.equal(childHtml, '<div>Sandpack content</div>')

    assert.deepEqual(
      SandpackErrorBoundary.getDerivedStateFromError(new Error('Boom')),
      { hasError: true },
    )

    const boundary = new SandpackErrorBoundary({
      children: createElement('div', null, 'Sandpack content'),
    })
    boundary.state = SandpackErrorBoundary.getDerivedStateFromError(
      new Error('Boom'),
    )
    const fallbackHtml = renderToStaticMarkup(boundary.render())
    assert.match(
      fallbackHtml,
      /<p[^>]*class="sandpack-error"[^>]*role="alert"[^>]*>[\s\S]*could not be loaded[\s\S]*<\/p>/,
    )
  })
})
