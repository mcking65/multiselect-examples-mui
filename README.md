# MUI Multi-Select Accessibility Examples

This project contains interactive React examples for investigating the
accessibility behavior of MUI multi-select controls. It is intended to help
browser engineers, accessibility engineers, component library developers, and
ARIA Working Group participants distinguish behavior provided by MUI from
behavior introduced by an example author.

The five initially selected issue labels in Default 1 and Chips 1 come from
Microsoft React Native Windows issue 9391:
https://github.com/microsoft/react-native-windows/issues/9391

The 15 additional issue labels come from the Microsoft React Native Windows
repository labels page:
https://github.com/microsoft/react-native-windows/labels

## Technology versions

- React 19.3.1
- Material UI 9.6.0
- Emotion React 11.14.0
- Emotion Styled 11.14.1
- Vite 8.4.6

## Prerequisites

- Node.js 20.19.0 or newer within Node.js 20, or Node.js 22.12.0 or newer
  (Vite requires `^20.19.0 || >=22.12.0`)
- npm
- Visual Studio Code (for local development)

## Install

From a terminal in the repository directory:

```sh
npm install
```

This creates a local `node_modules` directory and reads `package-lock.json`.

## Run locally on Windows

In Visual Studio Code, open the integrated terminal (PowerShell or Command
Prompt) and run:

```sh
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production build

Create a production build:

```sh
npm run build
```

Preview it locally:

```sh
npm run preview
```

The generated static site is in `dist/`.

## Deploy to Netlify

The included `netlify.toml` configures Netlify to run `npm run build` and publish
`dist/`.

To deploy from the Netlify website:

1. Import this Git repository.
2. Confirm that the build command is `npm run build`.
3. Confirm that the publish directory is `dist`.
4. Deploy the site.

Netlify can also use the same settings when deploying through Netlify CLI or
Git-based continuous deployment.

## Examples

The root URL is an index that links to all six examples. Examples are selected
with query parameters, so no server-side routing is required.

Each example uses a standard MUI `multiple` `Select` (`DefaultSelectExample`
with default comma-separated rendering, or `ChipSelectExample` with
`renderValue` rendering MUI `Chip` elements). Selected values are initialized in
the same relative order as the available options, distributing selected items
throughout the expanded list.

### Default 1 and Chips 1 (Issue labels)

- URLs: `/?example=default` (Default 1) and `/?example=chips` (Chips 1)
- 20 available labels from Microsoft React Native Windows, sorted
  alphabetically ignoring case.
- Initially selected (5 labels, in their relative order within the list):
  1. API: Completion
  2. Area: Accessibility
  3. enhancement
  4. Integration Follow-up
  5. Recommend: Not Planned
- Default 1 displays:
  `API: Completion, Area: Accessibility, enhancement, Integration Follow-up, Recommend: Not Planned`
- Chips 1 displays five chips in that same order.

### Default 2 and Chips 2 (People, given name first)

- URLs: `/?example=default2` (Default 2) and `/?example=chips2` (Chips 2)
- 15 available options ordered alphabetically by cartoon show (*The
  Flintstones*, *The Jetsons*, *Huckleberry Hound*, *Quick Draw McGraw*,
  *Snagglepuss*, *Yogi Bear*) and then alphabetically by given name (or full
  name for single-word names).
- Initially selected (3 options, in their relative order within the list):
  1. Barney Rubble
  2. Fred Flintstone
  3. George Slate
- Default 2 displays: `Barney Rubble, Fred Flintstone, George Slate`
- Chips 2 displays three chips in that same order.

### Default 3 and Chips 3 (People, family name first)

- URLs: `/?example=default3` (Default 3) and `/?example=chips3` (Chips 3)
- Same 15 characters in the same order as Default 2 and Chips 2, formatted
  family name first with a comma separating the family name from the given name
  (single-word names `Astro` and `Snagglepuss` have no comma).
- Initially selected (3 options, in their relative order within the list):
  1. Rubble, Barney
  2. Flintstone, Fred
  3. Slate, George
- Default 3 intentionally displays the ambiguous comma-separated string:
  `Rubble, Barney, Flintstone, Fred, Slate, George`
- Chips 3 displays three distinct chips, each containing the full name
  including its comma.

Shared option and initial-selection data is defined in `src/data/labels.js`.
Example metadata is configured in `src/examples/examples.js`, and each example
page embeds its source code and live preview via Sandpack.

## Adding another example

1. Export the available option list and initial selection array from
   `src/data/labels.js` (if reusing existing arrays, skip this step).
2. Add an entry to `examples` in `src/examples/examples.js` with `id`, `name`,
   `variant` (`'default'` or `'chips'`), `indexLabel`, `title`,
   `documentTitle`, `exampleHeading`, `label`, `optionsKey`, `options`,
   `initialSelectedKey`, and `initialSelected`.
3. Add a matching case in `ExampleDescription` inside
   `src/examples/ExamplePage.jsx`.
4. If introducing a new rendering variant beyond
   `src/examples/DefaultSelectExample.jsx` and
   `src/examples/ChipSelectExample.jsx`, create a standalone component under
   `src/examples/` and wire it into `getExampleComponentInfo` and
   `buildExampleAppCode` in `src/examples/examples.js` and into
   `src/examples/ExamplePage.jsx` (importing it both as a component and with
   `?raw` so `ExampleSandpack` stays in sync with the source file).
5. Add or update tests and document the new example in this README.

Routing in `src/App.jsx`, the index page list, per-page navigation, and the
embedded Sandpack editor and live preview (`src/ExampleSandpack.jsx`) all
update automatically from `src/examples/examples.js`.

Keep standalone example components independent of page chrome and free of
custom ARIA attributes and other accessibility workarounds so they work cleanly
both on the example page and inside Sandpack.

## MUI documentation

- [Select](https://mui.com/material-ui/react-select/)
- [Select API](https://mui.com/material-ui/api/select/)
- [Chip](https://mui.com/material-ui/react-chip/)
