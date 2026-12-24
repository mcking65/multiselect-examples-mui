# MUI Multi-Select Accessibility Examples

This project contains interactive React examples for investigating the
accessibility behavior of MUI multi-select controls. It is intended to help
browser engineers, accessibility engineers, component library developers, and
ARIA Working Group participants distinguish behavior provided by MUI from
behavior introduced by an example author.

The five labels used in both examples come from Microsoft React Native Windows
issue 9391: https://github.com/microsoft/react-native-windows/issues/9391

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

The root URL is an index that links to both examples. Examples are selected
with query parameters, so no server-side routing is required.

### Default MUI multiple Select

- URL: `/?example=default`
- Source: `src/examples/DefaultSelect.jsx`
- Uses MUI's standard `multiple` `Select` without `renderValue` or custom
  accessibility attributes. Collapsed selected values use MUI's default
  comma-separated presentation.

### Customized MUI multiple Select

- URL: `/?example=chips`
- Source: `src/examples/ChipSelect.jsx`
- Uses MUI's `multiple` `Select` with `renderValue` to display each selected
  value as a MUI `Chip`. Chips are separated only by CSS spacing and have no
  delete controls or custom accessibility behavior.

All five labels are initially selected:

1. API: Completion
2. Area: Accessibility
3. Integration Follow-up
4. Recommend: Not Planned
5. enhancement

Shared label data is defined in `src/data/labels.js`.

## Adding another example

1. Add a React component under `src/examples/`.
2. Import and route it from `App.jsx` using a new query parameter value.
3. Add a link to the component on `IndexPage`.
4. Add the example's URL and description to this README.

Keep the example component independent so each example can remain shareable
and easy to copy into CodePen.

## CodePen

To reproduce an example in CodePen:

1. Use the React and ReactDOM JavaScript preprocessor settings.
2. Include MUI and Emotion packages as ESM imports or use them in a hosted
   React/Material UI CodePen setup.
3. Copy the shared labels from `src/data/labels.js`.
4. Copy the contents of the selected example component.
5. Add the following CSS to the CodePen CSS panel:

```css
:root {
  font-family: Arial, Helvetica, sans-serif;
  color: #1f2933;
  background: #ffffff;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

.page {
  width: 760px;
  max-width: calc(100% - 40px);
  margin: 48px auto;
}

h1 {
  margin: 0 0 16px;
  font-size: 32px;
  line-height: 1.2;
}

.example-navigation {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.description,
.page > p {
  margin: 0 0 24px;
  line-height: 1.5;
}

.select-control {
  width: 100%;
}

.chip-values {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
```

6. Render the example component as the React root, or replace its imports of
   `issueLabels` with the label array shown above.

The default example needs the complete page and select CSS above but does not
need `.chip-values`. The chips example requires all of the CSS, particularly
`.chip-values`, to separate each MUI Chip by CSS spacing.

The example should remain free of custom ARIA attributes and other
accessibility workarounds.

## MUI documentation

- [Select](https://mui.com/material-ui/react-select/)
- [Select API](https://mui.com/material-ui/api/select/)
- [Chip](https://mui.com/material-ui/react-chip/)
