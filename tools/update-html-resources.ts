import fs from 'node:fs'
import path from 'node:path'
import tsParser from '@typescript-eslint/parser'
import type { TSESTree } from '@typescript-eslint/types'
import mathElements from '../lib/utils/math-elements.json' with { type: 'json' }
// @ts-expect-error -- `@types/jsdom` would add the DOM globals to the whole project
import jsdom from 'jsdom'
import { httpGet } from './lib/http.ts'

interface CompatData {
  __compat: { status: { deprecated: boolean } }
}

main()

async function main() {
  const [bcdJson, obsoleteHtml, domTagConfig] = await Promise.all([
    httpGet('https://unpkg.com/@mdn/browser-compat-data/data.json'),
    httpGet('https://html.spec.whatwg.org/multipage/obsolete.html'),
    httpGet(
      'https://raw.githubusercontent.com/vuejs/core/main/packages/shared/src/domTagConfig.ts'
    )
  ])
  const bcd: {
    html: { elements: Record<string, CompatData> }
    svg: { elements: Record<string, CompatData> }
  } = JSON.parse(bcdJson)

  const vueTags = getVueNativeTags(domTagConfig)
  updateDeprecatedHTMLElements()
  const htmlElements = updateHTMLElements()
  const svgElements = updateSVGElements()

  // Keep Vue-specific tags separate so they don't change other rules' HTML and SVG checks.
  const extraTags = [...vueTags].filter(
    (tag) =>
      !htmlElements.has(tag) &&
      !svgElements.has(tag) &&
      !mathElements.includes(tag)
  )
  fs.writeFileSync(
    path.resolve(
      import.meta.dirname,
      '../lib/utils/vue-extra-native-tags.json'
    ),
    `${JSON.stringify(
      extraTags.sort((a, b) => a.localeCompare(b)),
      null,
      2
    )}\n`,
    'utf8'
  )

  // ------------------------------------------------------------------------------
  // Update deprecated-html-elements.json
  // ------------------------------------------------------------------------------
  function updateDeprecatedHTMLElements() {
    const DEPRECATED_HTML_ELEMENTS_PATH = path.resolve(
      import.meta.dirname,
      '../lib/utils/deprecated-html-elements.json'
    )
    const elements = new Set<string>()

    // `:scope` never matches a `DocumentFragment`, so `obsoleteHtml` has to be
    // parsed as a document rather than with `jsdom.JSDOM.fragment()`.
    const { document } = new jsdom.JSDOM(obsoleteHtml).window
    const domDl = document.querySelector(
      ':scope [id="non-conforming-features"] ~ dl'
    )
    if (!domDl) {
      throw new Error(
        'Could not find the "Non-conforming features" element list in the HTML Standard'
      )
    }
    for (const code of domDl.querySelectorAll(':scope dt code')) {
      const name = code.textContent.trim()
      if (name) elements.add(name)
    }

    if (elements.size === 0) {
      throw new Error('No deprecated HTML elements found')
    }

    fs.writeFileSync(
      DEPRECATED_HTML_ELEMENTS_PATH,
      `${JSON.stringify(
        [...elements].sort((a, b) => a.localeCompare(b)),
        null,
        2
      )}\n`,
      'utf8'
    )
  }

  // ------------------------------------------------------------------------------
  // Update html-elements.json
  // ------------------------------------------------------------------------------
  function updateHTMLElements() {
    const HTML_ELEMENTS_PATH = path.resolve(
      import.meta.dirname,
      '../lib/utils/html-elements.json'
    )
    const DEPRECATED_HTML_ELEMENTS_PATH = path.resolve(
      import.meta.dirname,
      '../lib/utils/deprecated-html-elements.json'
    )
    const elements = new Set<string>()
    // Read the file only now, after `updateDeprecatedHTMLElements()` has rewritten it.
    const deprecatedHtmlElements = new Set<string>(
      JSON.parse(fs.readFileSync(DEPRECATED_HTML_ELEMENTS_PATH, 'utf8'))
    )

    for (const [name, element] of Object.entries(bcd.html.elements)) {
      if (
        deprecatedHtmlElements.has(name) ||
        element.__compat.status.deprecated
      ) {
        continue
      }
      elements.add(name)
    }

    if (elements.size === 0) {
      throw new Error('No HTML elements found')
    }

    fs.writeFileSync(
      HTML_ELEMENTS_PATH,
      `${JSON.stringify(
        [...elements].sort((a, b) => a.localeCompare(b)),
        null,
        2
      )}\n`,
      'utf8'
    )
    return elements
  }

  // ------------------------------------------------------------------------------
  // Update svg-elements.json
  // ------------------------------------------------------------------------------
  function updateSVGElements() {
    const SVG_ELEMENTS_PATH = path.resolve(
      import.meta.dirname,
      '../lib/utils/svg-elements.json'
    )
    const elements = new Set<string>()

    for (const [name, element] of Object.entries(bcd.svg.elements)) {
      if (element.__compat.status.deprecated) {
        continue
      }
      elements.add(name)
    }

    if (elements.size === 0) {
      throw new Error('No SVG elements found')
    }

    fs.writeFileSync(
      SVG_ELEMENTS_PATH,
      `${JSON.stringify(
        [...elements].sort((a, b) => a.localeCompare(b)),
        null,
        2
      )}\n`,
      'utf8'
    )
    return elements
  }
}

function getVueNativeTags(source: string) {
  const missing = new Set(['HTML_TAGS', 'SVG_TAGS', 'MATH_TAGS'])
  const tags = new Set<string>()
  for (const statement of tsParser.parse(source).body) {
    if (statement.type !== 'VariableDeclaration') continue
    for (const { id, init } of statement.declarations) {
      if (!init || id.type !== 'Identifier' || !missing.has(id.name)) continue
      const names = readString(init).split(',')
      if (names.some((name) => !/^[a-z][\da-z-]*$/iu.test(name))) {
        throw new Error(`Invalid tag in ${id.name}`)
      }
      for (const name of names) tags.add(name)
      missing.delete(id.name)
    }
  }
  if (missing.size > 0) {
    throw new Error(`Missing Vue tag lists: ${[...missing].join(', ')}`)
  }
  return tags
}

// Vue splits long tag lists across several concatenated string literals.
function readString(node: TSESTree.Expression): string {
  if (node.type === 'Literal' && typeof node.value === 'string')
    return node.value
  if (node.type === 'BinaryExpression' && node.operator === '+') {
    return readString(node.left) + readString(node.right)
  }
  throw new Error('Expected a string literal in the Vue tag list')
}
