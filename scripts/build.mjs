import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { build } from 'vite'

// Capture once so even a build spanning New Year uses the same year in both bundles.
const define = {
  'import.meta.env.VITE_COPYRIGHT_YEAR': JSON.stringify(
    new Date().getFullYear(),
  ),
}
await build({ define })
// Keep the temporary SSR bundle near node_modules so React resolves normally.
// It runs only during the build and is never part of the deployed output.
const temporary = await mkdtemp(
  new URL('../node_modules/.portfolio-prerender-', import.meta.url),
)
try {
  await build({
    define,
    publicDir: false,
    build: {
      ssr: 'src/App.jsx',
      outDir: temporary,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: 'app.mjs' } },
    },
  })
  const { default: App } = await import(
    pathToFileURL(join(temporary, 'app.mjs'))
  )
  const markup = renderToString(
    createElement(StrictMode, null, createElement(App)),
  )
  const path = new URL('../dist/index.html', import.meta.url)
  const template = await readFile(path, 'utf8')
  const root = '<div id="root"></div>'
  if (!template.includes(root))
    throw new Error('Homepage root marker is missing')
  await writeFile(
    path,
    template.replace(root, () => `<div id="root">${markup}</div>`),
  )
  console.log('Prerendered homepage from React components.')
} finally {
  await rm(temporary, { recursive: true, force: true })
}
