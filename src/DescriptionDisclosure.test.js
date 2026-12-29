import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let server
let DefaultSelect
let ChipSelect
let ExamplePage
let examples
let DescriptionDisclosure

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
  ;({ default: DescriptionDisclosure } = await server.ssrLoadModule(
    '/src/DescriptionDisclosure.jsx',
  ))
})

after(async () => {
  await server?.close()
})

function assertExamplePageStructure(html, expectedTitle, expectedText) {
  assert.match(html, new RegExp(`<h1>${expectedTitle}</h1>`))
  const disclosureMatch = html.match(
    /<h2><button[^>]*type="button"[^>]*aria-expanded="false"[^>]*aria-controls="description"[^>]*>Description<\/button><\/h2><div id="description"[^>]*hidden=""[^>]*>[\s\S]*?<\/div>(<h2>([\s\S]*?)<\/h2>)/,
  )
  assert.ok(
    disclosureMatch,
    'Expected collapsed Description disclosure immediately followed by an h2',
  )
  assert.match(
    disclosureMatch[2].replaceAll(/<[^>]+>/g, ''),
    /\bexample\b/i,
    'Expected h2 following Description to include the word "example"',
  )
  assert.ok(html.includes(expectedText))

  const descriptionButtonIndex = html.indexOf('aria-controls="description"')
  const exampleHeadingIndex =
    disclosureMatch.index +
    disclosureMatch[0].length -
    disclosureMatch[1].length
  const descriptionEndIndex = exampleHeadingIndex - '</div>'.length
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
      index > descriptionHeadingPosition &&
      level === 'h2' &&
      /\bexample\b/i.test(text),
  )
  assert.notEqual(
    exampleHeadingPosition,
    -1,
    'Expected h2 containing "example" after the h2 "Description" heading',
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

const expectedDescriptionSnippets = {
  default: 'default MUI comma-separated rendering of selected options',
  default2: 'given name first',
  default3: 'family name first, with a comma separating the family name',
  chips: 'chips with MUI renderValue',
  chips2: 'given name first',
  chips3: 'family name first, with a comma separating the family name',
}

describe('example page description disclosures', () => {
  test('DefaultSelect renders collapsed description before Example heading', () => {
    const html = renderToStaticMarkup(createElement(DefaultSelect))
    assertExamplePageStructure(
      html,
      'Default 1: MUI Multiple Select',
      expectedDescriptionSnippets.default,
    )
  })

  test('ChipSelect renders collapsed description before Example heading', () => {
    const html = renderToStaticMarkup(createElement(ChipSelect))
    assertExamplePageStructure(
      html,
      'Chips 1: Customized MUI Multiple Select with Chips',
      expectedDescriptionSnippets.chips,
    )
  })

  for (const id of ['default2', 'default3', 'chips2', 'chips3']) {
    test(`${id} renders collapsed description before Example heading`, () => {
      const example = examples.find((item) => item.id === id)
      const html = renderToStaticMarkup(createElement(ExamplePage, { example }))
      assertExamplePageStructure(
        html,
        example.title,
        expectedDescriptionSnippets[id],
      )
    })
  }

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
