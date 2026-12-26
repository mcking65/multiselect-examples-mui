import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let server
let DefaultSelect
let ChipSelect
let DescriptionDisclosure

before(async () => {
  server = await createServer({
    server: { middlewareMode: true, hmr: false },
    appType: 'custom',
    logLevel: 'error',
  })
  ;({ default: DefaultSelect } = await server.ssrLoadModule(
    '/src/examples/DefaultSelect.jsx',
  ))
  ;({ default: ChipSelect } = await server.ssrLoadModule(
    '/src/examples/ChipSelect.jsx',
  ))
  ;({ default: DescriptionDisclosure } = await server.ssrLoadModule(
    '/src/DescriptionDisclosure.jsx',
  ))
})

after(async () => {
  await server?.close()
})

function assertExamplePageStructure(html, expectedTitle, expectedText) {
  assert.match(html, new RegExp(`<h1>${expectedTitle}</h1>`))
  assert.match(
    html,
    /<h2><button[^>]*type="button"[^>]*aria-expanded="false"[^>]*aria-controls="description"[^>]*>Description<\/button><\/h2><div id="description"[^>]*hidden=""[^>]*>[\s\S]*?<\/div><h2>Example<\/h2>/,
  )
  assert.ok(html.includes(expectedText))

  const descriptionButtonIndex = html.indexOf('aria-controls="description"')
  const descriptionEndIndex = html.indexOf('</div><h2>Example</h2>')
  const exampleHeadingIndex = html.indexOf('<h2>Example</h2>')
  const selectControlIndex = html.indexOf('select-control')

  assert.ok(descriptionButtonIndex !== -1)
  assert.ok(descriptionEndIndex !== -1)
  assert.ok(descriptionButtonIndex < descriptionEndIndex)
  assert.ok(descriptionEndIndex < exampleHeadingIndex)
  assert.ok(exampleHeadingIndex < selectControlIndex)

  const headings = [...html.matchAll(/<(h[1-6])>([\s\S]*?)<\/\1>/g)].map(
    ([, level, content]) => [level, content.replaceAll(/<[^>]+>/g, '')],
  )
  const titleHeadingPosition = headings.findIndex(
    ([level, text]) => level === 'h1' && text === expectedTitle,
  )
  assert.notEqual(titleHeadingPosition, -1, `Expected h1 "${expectedTitle}"`)

  const descriptionHeadingPosition = headings.findIndex(
    ([level, text], index) =>
      index > titleHeadingPosition && level === 'h2' && text === 'Description',
  )
  assert.notEqual(
    descriptionHeadingPosition,
    -1,
    'Expected h2 "Description" after the h1 heading',
  )

  const exampleHeadingPosition = headings.findIndex(
    ([level, text], index) =>
      index > descriptionHeadingPosition && level === 'h2' && text === 'Example',
  )
  assert.notEqual(
    exampleHeadingPosition,
    -1,
    'Expected h2 "Example" after the h2 "Description" heading',
  )

  const sourceCodeHeadingPosition = headings.findIndex(
    ([level, text], index) =>
      index > exampleHeadingPosition && level === 'h2' && text === 'Source code',
  )
  assert.notEqual(
    sourceCodeHeadingPosition,
    -1,
    'Expected h2 "Source code" after the h2 "Example" heading',
  )

  const sourceCodeHeadingIndex = html.indexOf('<h2>Source code</h2>')
  assert.ok(selectControlIndex < sourceCodeHeadingIndex)
}

describe('example page description disclosures', () => {
  test('DefaultSelect renders collapsed description before Example heading', () => {
    const html = renderToStaticMarkup(createElement(DefaultSelect))
    assertExamplePageStructure(
      html,
      'Default MUI Multiple Select',
      'This example uses MUI&#x27;s standard multiple Select and its default comma-separated rendering of selected values.',
    )
  })

  test('ChipSelect renders collapsed description before Example heading', () => {
    const html = renderToStaticMarkup(createElement(ChipSelect))
    assertExamplePageStructure(
      html,
      'Customized MUI Multiple Select with Chips',
      'This example uses MUI&#x27;s multiple Select with renderValue to display each selected value in a separate Chip.',
    )
  })

  test('DescriptionDisclosure links aria-controls to a custom id', () => {
    const html = renderToStaticMarkup(
      createElement(
        DescriptionDisclosure,
        { id: 'custom-desc' },
        createElement('p', null, 'Details'),
      ),
    )
    assert.match(
      html,
      /<h2><button[^>]*type="button"[^>]*aria-expanded="false"[^>]*aria-controls="custom-desc"[^>]*>Description<\/button><\/h2><div id="custom-desc"[^>]*hidden=""[^>]*><p>Details<\/p><\/div>/,
    )
  })
})
