import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let server
let App
let ExamplePage
let examples
let getExampleById
let DefaultSelectExample
let ChipSelectExample

const originalIssueLabels = [
  'API: Completion',
  'Area: Accessibility',
  'Integration Follow-up',
  'Recommend: Not Planned',
  'enhancement',
]

const expectedGivenNameFirst = [
  'Fred Flintstone',
  'Barney Rubble',
  'George Slate',
]

const expectedFamilyNameFirst = [
  'Flintstone, Fred',
  'Rubble, Barney',
  'Slate, George',
]

before(async () => {
  server = await createServer({
    server: { middlewareMode: true, ws: false },
    appType: 'custom',
    logLevel: 'error',
  })
  ;({ default: App } = await server.ssrLoadModule('/src/App.jsx'))
  ;({ default: ExamplePage } = await server.ssrLoadModule(
    '/src/examples/ExamplePage.jsx',
  ))
  ;({ examples, getExampleById } = await server.ssrLoadModule(
    '/src/examples/examples.js',
  ))
  ;({ default: DefaultSelectExample } = await server.ssrLoadModule(
    '/src/examples/DefaultSelectExample.jsx',
  ))
  ;({ default: ChipSelectExample } = await server.ssrLoadModule(
    '/src/examples/ChipSelectExample.jsx',
  ))
})

after(async () => {
  await server?.close()
})

function withSearch(search, fn) {
  const previousWindow = globalThis.window
  globalThis.window = { location: { search } }
  try {
    return fn()
  } finally {
    if (previousWindow === undefined) {
      delete globalThis.window
    } else {
      globalThis.window = previousWindow
    }
  }
}

describe('six multiselect examples', () => {
  test('defines all six examples with expected names, labels, and options', () => {
    assert.deepEqual(
      examples.map(({ id, name, variant, label }) => ({
        id,
        name,
        variant,
        label,
      })),
      [
        {
          id: 'default',
          name: 'Default 1',
          variant: 'default',
          label: 'Issue labels',
        },
        {
          id: 'default2',
          name: 'Default 2',
          variant: 'default',
          label: 'People',
        },
        {
          id: 'default3',
          name: 'Default 3',
          variant: 'default',
          label: 'People',
        },
        {
          id: 'chips',
          name: 'Chips 1',
          variant: 'chips',
          label: 'Issue labels',
        },
        {
          id: 'chips2',
          name: 'Chips 2',
          variant: 'chips',
          label: 'People',
        },
        {
          id: 'chips3',
          name: 'Chips 3',
          variant: 'chips',
          label: 'People',
        },
      ],
    )

    assert.deepEqual(getExampleById('default').options, originalIssueLabels)
    assert.deepEqual(getExampleById('chips').options, originalIssueLabels)
    assert.deepEqual(getExampleById('default2').options, expectedGivenNameFirst)
    assert.deepEqual(getExampleById('chips2').options, expectedGivenNameFirst)
    assert.deepEqual(
      getExampleById('default3').options,
      expectedFamilyNameFirst,
    )
    assert.deepEqual(getExampleById('chips3').options, expectedFamilyNameFirst)
  })

  test('index page links to all six examples', () => {
    const html = withSearch('', () => renderToStaticMarkup(createElement(App)))

    for (const example of examples) {
      assert.ok(
        html.includes(`?example=${example.id}`),
        `Expected link to ?example=${example.id}`,
      )
      assert.ok(
        html.includes(example.name),
        `Expected link text containing ${example.name}`,
      )
    }
  })

  test('each example route resolves and links to all six examples in navigation', () => {
    for (const example of examples) {
      const html = withSearch(`?example=${example.id}`, () =>
        renderToStaticMarkup(createElement(App)),
      )
      assert.ok(html.includes(`<h1>${example.title}</h1>`))

      const navMatch = html.match(
        /<nav[^>]*aria-label="Multi-select Examples"[^>]*>([\s\S]*?)<\/nav>/,
      )
      assert.ok(navMatch, `Expected navigation landmark on ${example.id}`)
      const navHtml = navMatch[1]

      for (const item of examples) {
        assert.ok(navHtml.includes(`?example=${item.id}`))
        assert.ok(navHtml.includes(`>${item.name}</a>`))
      }
      assert.match(
        navHtml,
        new RegExp(
          `<a[^>]*href="[^"]*\\?example=${example.id}"[^>]*aria-current="page"[^>]*>${example.name}</a>`,
        ),
      )
    }
  })

  test('default examples render comma-separated values without disambiguation', () => {
    const default1Html = renderToStaticMarkup(
      createElement(DefaultSelectExample),
    )
    assert.ok(default1Html.includes('id="default-label"'))
    assert.ok(default1Html.includes('id="default-select"'))
    assert.ok(default1Html.includes(originalIssueLabels.join(', ')))

    const default2Html = renderToStaticMarkup(
      createElement(DefaultSelectExample, {
        idPrefix: 'default2',
        label: 'People',
        options: expectedGivenNameFirst,
      }),
    )
    assert.ok(default2Html.includes('Fred Flintstone, Barney Rubble, George Slate'))
    assert.ok(!default2Html.includes('MuiChip-label'))

    const default3Html = renderToStaticMarkup(
      createElement(DefaultSelectExample, {
        idPrefix: 'default3',
        label: 'People',
        options: expectedFamilyNameFirst,
      }),
    )
    assert.ok(
      default3Html.includes(
        'Flintstone, Fred, Rubble, Barney, Slate, George',
      ),
    )
    assert.ok(!default3Html.includes('MuiChip-label'))
  })

  test('chips examples render distinct chips and keep comma names as single options', () => {
    const getChipLabels = (html) =>
      [
        ...html.matchAll(/class="[^"]*MuiChip-label[^"]*">([^<]*)<\/span>/g),
      ].map(([, text]) => text)

    const chips1Html = renderToStaticMarkup(createElement(ChipSelectExample))
    assert.ok(chips1Html.includes('id="chips-label"'))
    assert.ok(chips1Html.includes('id="chips-select"'))
    assert.deepEqual(getChipLabels(chips1Html), originalIssueLabels)

    const chips2Html = renderToStaticMarkup(
      createElement(ChipSelectExample, {
        idPrefix: 'chips2',
        label: 'People',
        options: expectedGivenNameFirst,
      }),
    )
    assert.deepEqual(getChipLabels(chips2Html), expectedGivenNameFirst)

    const chips3Html = renderToStaticMarkup(
      createElement(ChipSelectExample, {
        idPrefix: 'chips3',
        label: 'People',
        options: expectedFamilyNameFirst,
      }),
    )
    assert.deepEqual(getChipLabels(chips3Html), expectedFamilyNameFirst)
    assert.equal(getExampleById('chips3').options.length, 3)

    const pageHtml = renderToStaticMarkup(
      createElement(ExamplePage, { example: getExampleById('chips3') }),
    )
    assert.ok(pageHtml.includes('People'))
    assert.deepEqual(getChipLabels(pageHtml), expectedFamilyNameFirst)
  })
})
