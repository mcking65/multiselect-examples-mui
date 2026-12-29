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

const expectedIssueLabels = [
  'API: Completion',
  'API: Wrong Default',
  'Area: Accessibility',
  'Area: ActivityIndicator',
  'Area: Alert',
  'Area: Animation',
  'Area: App Template',
  'Area: Appearance',
  'Area: AppState',
  'Area: AsyncStorage',
  'Area: Autolinking',
  'Area: Borders and Brushes',
  'Area: Build Infrastructure',
  'Area: Bundle',
  'Area: Button',
  'Area: CheckBox',
  'Area: Developer Experience',
  'enhancement',
  'Integration Follow-up',
  'Recommend: Not Planned',
]

const expectedInitialIssueLabels = [
  'API: Completion',
  'Area: Accessibility',
  'enhancement',
  'Integration Follow-up',
  'Recommend: Not Planned',
]

const expectedGivenNameFirst = [
  'Bamm-Bamm Rubble',
  'Barney Rubble',
  'Betty Rubble',
  'Fred Flintstone',
  'George Slate',
  'Pebbles Flintstone',
  'Wilma Flintstone',
  'Astro',
  'Elroy Jetson',
  'Judy Jetson',
  'Huckleberry Hound',
  'Quick Draw McGraw',
  'Snagglepuss',
  'Boo Boo Bear',
  'Yogi Bear',
]

const expectedInitialGivenNameFirst = [
  'Barney Rubble',
  'Fred Flintstone',
  'George Slate',
]

const expectedFamilyNameFirst = [
  'Rubble, Bamm-Bamm',
  'Rubble, Barney',
  'Rubble, Betty',
  'Flintstone, Fred',
  'Slate, George',
  'Flintstone, Pebbles',
  'Flintstone, Wilma',
  'Astro',
  'Jetson, Elroy',
  'Jetson, Judy',
  'Hound, Huckleberry',
  'McGraw, Quick Draw',
  'Snagglepuss',
  'Bear, Boo Boo',
  'Bear, Yogi',
]

const expectedInitialFamilyNameFirst = [
  'Rubble, Barney',
  'Flintstone, Fred',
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

function getChipLabels(html) {
  return [
    ...html.matchAll(/class="[^"]*MuiChip-label[^"]*">([^<]*)<\/span>/g),
  ].map(([, text]) => text)
}

function assertInRelativeOrder(options, selected) {
  let previousIndex = -1
  for (const item of selected) {
    const index = options.indexOf(item)
    assert.notEqual(index, -1, `Expected "${item}" to be in available options`)
    assert.ok(
      index > previousIndex,
      `Expected "${item}" to appear after index ${previousIndex}`,
    )
    previousIndex = index
  }
}

describe('six multiselect examples', () => {
  test('defines all six examples with expected names, labels, counts, and options', () => {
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

    assert.equal(getExampleById('default').options.length, 20)
    assert.equal(getExampleById('chips').options.length, 20)
    assert.equal(getExampleById('default').initialSelected.length, 5)
    assert.equal(getExampleById('chips').initialSelected.length, 5)

    for (const id of ['default2', 'default3', 'chips2', 'chips3']) {
      assert.equal(getExampleById(id).options.length, 15)
      assert.equal(getExampleById(id).initialSelected.length, 3)
    }

    assert.deepEqual(getExampleById('default').options, expectedIssueLabels)
    assert.deepEqual(getExampleById('chips').options, expectedIssueLabels)
    assert.deepEqual(
      getExampleById('default').initialSelected,
      expectedInitialIssueLabels,
    )
    assert.deepEqual(
      getExampleById('chips').initialSelected,
      expectedInitialIssueLabels,
    )

    assert.deepEqual(getExampleById('default2').options, expectedGivenNameFirst)
    assert.deepEqual(getExampleById('chips2').options, expectedGivenNameFirst)
    assert.deepEqual(
      getExampleById('default2').initialSelected,
      expectedInitialGivenNameFirst,
    )
    assert.deepEqual(
      getExampleById('chips2').initialSelected,
      expectedInitialGivenNameFirst,
    )

    assert.deepEqual(
      getExampleById('default3').options,
      expectedFamilyNameFirst,
    )
    assert.deepEqual(getExampleById('chips3').options, expectedFamilyNameFirst)
    assert.deepEqual(
      getExampleById('default3').initialSelected,
      expectedInitialFamilyNameFirst,
    )
    assert.deepEqual(
      getExampleById('chips3').initialSelected,
      expectedInitialFamilyNameFirst,
    )

    // Corresponding Default and Chips examples share identical option lists
    assert.deepEqual(
      getExampleById('default').options,
      getExampleById('chips').options,
    )
    assert.deepEqual(
      getExampleById('default2').options,
      getExampleById('chips2').options,
    )
    assert.deepEqual(
      getExampleById('default3').options,
      getExampleById('chips3').options,
    )
  })

  test('initial selections follow relative order and new options start unselected', () => {
    for (const example of examples) {
      assertInRelativeOrder(example.options, example.initialSelected)
      const unselected = example.options.filter(
        (option) => !example.initialSelected.includes(option),
      )
      assert.equal(
        unselected.length,
        example.options.length - example.initialSelected.length,
      )
    }

    // Issue labels newly added options are all unselected
    const originalIssueSet = new Set(expectedInitialIssueLabels)
    for (const option of expectedIssueLabels) {
      if (!originalIssueSet.has(option)) {
        assert.ok(!getExampleById('default').initialSelected.includes(option))
        assert.ok(!getExampleById('chips').initialSelected.includes(option))
      }
    }

    // Single-word names remain single options without commas
    for (const singleWord of ['Astro', 'Snagglepuss']) {
      for (const id of ['default2', 'default3', 'chips2', 'chips3']) {
        const example = getExampleById(id)
        assert.ok(example.options.includes(singleWord))
        assert.ok(!singleWord.includes(','))
        assert.ok(!example.initialSelected.includes(singleWord))
      }
    }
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

  test('default examples render comma-separated selected values in option order', () => {
    const default1Html = renderToStaticMarkup(
      createElement(DefaultSelectExample),
    )
    assert.ok(default1Html.includes('id="default-label"'))
    assert.ok(default1Html.includes('id="default-select"'))
    assert.ok(
      default1Html.includes(
        'API: Completion, Area: Accessibility, enhancement, Integration Follow-up, Recommend: Not Planned',
      ),
    )

    const default2Html = renderToStaticMarkup(
      createElement(DefaultSelectExample, {
        idPrefix: 'default2',
        label: 'People',
        options: expectedGivenNameFirst,
        initialSelected: expectedInitialGivenNameFirst,
      }),
    )
    assert.ok(
      default2Html.includes('Barney Rubble, Fred Flintstone, George Slate'),
    )
    assert.ok(!default2Html.includes('MuiChip-label'))

    const default3Html = renderToStaticMarkup(
      createElement(DefaultSelectExample, {
        idPrefix: 'default3',
        label: 'People',
        options: expectedFamilyNameFirst,
        initialSelected: expectedInitialFamilyNameFirst,
      }),
    )
    assert.ok(
      default3Html.includes(
        'Rubble, Barney, Flintstone, Fred, Slate, George',
      ),
    )
    assert.ok(!default3Html.includes('MuiChip-label'))
  })

  test('chips examples render distinct chips in option order and preserve commas', () => {
    const chips1Html = renderToStaticMarkup(createElement(ChipSelectExample))
    assert.ok(chips1Html.includes('id="chips-label"'))
    assert.ok(chips1Html.includes('id="chips-select"'))
    assert.deepEqual(getChipLabels(chips1Html), expectedInitialIssueLabels)

    const chips2Html = renderToStaticMarkup(
      createElement(ChipSelectExample, {
        idPrefix: 'chips2',
        label: 'People',
        options: expectedGivenNameFirst,
        initialSelected: expectedInitialGivenNameFirst,
      }),
    )
    assert.deepEqual(getChipLabels(chips2Html), expectedInitialGivenNameFirst)

    const chips3Html = renderToStaticMarkup(
      createElement(ChipSelectExample, {
        idPrefix: 'chips3',
        label: 'People',
        options: expectedFamilyNameFirst,
        initialSelected: expectedInitialFamilyNameFirst,
      }),
    )
    assert.deepEqual(getChipLabels(chips3Html), expectedInitialFamilyNameFirst)

    const pageHtml = renderToStaticMarkup(
      createElement(ExamplePage, { example: getExampleById('chips3') }),
    )
    assert.ok(pageHtml.includes('People'))
    assert.deepEqual(getChipLabels(pageHtml), expectedInitialFamilyNameFirst)
  })

  test('newly added options can be included in and excluded from the initial selection', () => {
    const cases = [
      {
        Component: DefaultSelectExample,
        example: getExampleById('default'),
        addedOption: 'API: Wrong Default',
      },
      {
        Component: ChipSelectExample,
        example: getExampleById('chips'),
        addedOption: 'Area: Button',
      },
      {
        Component: DefaultSelectExample,
        example: getExampleById('default2'),
        addedOption: 'Astro',
      },
      {
        Component: ChipSelectExample,
        example: getExampleById('chips2'),
        addedOption: 'Yogi Bear',
      },
      {
        Component: DefaultSelectExample,
        example: getExampleById('default3'),
        addedOption: 'Bear, Yogi',
      },
      {
        Component: ChipSelectExample,
        example: getExampleById('chips3'),
        addedOption: 'Flintstone, Wilma',
      },
    ]

    for (const { Component, example, addedOption } of cases) {
      assert.ok(example.options.includes(addedOption))
      assert.ok(!example.initialSelected.includes(addedOption))

      const initialHtml = renderToStaticMarkup(
        createElement(Component, {
          idPrefix: example.id,
          label: example.label,
          options: example.options,
          initialSelected: example.initialSelected,
        }),
      )
      assert.ok(!initialHtml.includes(`>${addedOption}<`))

      const withAdded = [...example.initialSelected, addedOption]
      const selectedHtml = renderToStaticMarkup(
        createElement(Component, {
          idPrefix: example.id,
          label: example.label,
          options: example.options,
          initialSelected: withAdded,
        }),
      )
      if (example.variant === 'chips') {
        assert.deepEqual(getChipLabels(selectedHtml), withAdded)
      } else {
        assert.ok(selectedHtml.includes(addedOption))
      }

      const deselectedHtml = renderToStaticMarkup(
        createElement(Component, {
          idPrefix: example.id,
          label: example.label,
          options: example.options,
          initialSelected: withAdded.filter((item) => item !== addedOption),
        }),
      )
      assert.ok(!deselectedHtml.includes(`>${addedOption}<`))
    }
  })
})
