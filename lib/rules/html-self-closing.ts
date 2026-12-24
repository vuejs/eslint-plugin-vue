/**
 * @author Toru Nagashima
 * @copyright 2016 Toru Nagashima. All rights reserved.
 * See LICENSE file in root directory for full license.
 */
import utils from '../utils/index.ts'

/**
 * These strings wil be displayed in error messages.
 */
const ELEMENT_TYPE_MESSAGES = Object.freeze({
  NORMAL: 'HTML elements',
  VOID: 'HTML void elements',
  COMPONENT: 'Vue.js custom components',
  SVG: 'SVG elements',
  MATH: 'MathML elements',
  UNKNOWN: 'unknown elements'
})

interface Options {
  NORMAL: 'always' | 'never'
  VOID: 'always' | 'never'
  COMPONENT: 'always' | 'never'
  SVG: 'always' | 'never'
  MATH: 'always' | 'never'
  UNKNOWN: null
}

/**
 * Normalize the given options.
 */
function parseOptions(options: any): Options {
  return {
    NORMAL: (options && options.html && options.html.normal) || 'always',
    VOID: (options && options.html && options.html.void) || 'never',
    COMPONENT: (options && options.html && options.html.component) || 'always',
    SVG: (options && options.svg) || 'always',
    MATH: (options && options.math) || 'always',
    UNKNOWN: null
  }
}

/**
 * Get the elementType of the given element.
 */
function getElementType(node: VElement): keyof Options {
  if (
    utils.isCustomComponent(node) ||
    utils.isVueBuiltInElementName(node.rawName)
  ) {
    return 'COMPONENT'
  }
  if (utils.isHtmlElementNode(node)) {
    return utils.isHtmlVoidElementName(node.name) ? 'VOID' : 'NORMAL'
  }
  if (utils.isSvgElementNode(node)) {
    return 'SVG'
  }
  return utils.isMathElementNode(node) ? 'MATH' : 'UNKNOWN'
}

/**
 * Check whether Vue keeps the whitespace-only content of the given element.
 */
function isWhitespacePreserved(node: VElement): boolean {
  for (
    let element: VElement | VDocumentFragment = node;
    element.type === 'VElement';
    element = element.parent
  ) {
    if (element.rawName === 'pre') return true
  }
  return (
    utils.isHtmlElementNode(node) &&
    (node.rawName === 'textarea' || node.rawName === 'title')
  )
}

/**
 * Check whether the given element is empty or not.
 * Ignore only HTML whitespace. Vue preserves non-breaking spaces as text.
 */
function isEmpty(node: VElement, sourceCode: SourceCode): boolean {
  const start = node.startTag.range[1]
  const end = node.endTag == null ? node.range[1] : node.endTag.range[0]
  const content = sourceCode.text.slice(start, end)

  return (
    !/[^\t\n\f\r ]/u.test(content) &&
    (content === '' ||
      // Vue drops a newline right after <pre> and <textarea>.
      ((node.rawName === 'pre' || node.rawName === 'textarea') &&
        /^\r?\n$/u.test(content)) ||
      !isWhitespacePreserved(node))
  )
}

export default {
  meta: {
    type: 'layout',
    docs: {
      description: 'enforce self-closing style',
      categories: ['vue3-strongly-recommended', 'vue2-strongly-recommended'],
      url: 'https://eslint.vuejs.org/rules/html-self-closing.html'
    },
    fixable: 'code',
    schema: {
      definitions: {
        optionValue: {
          enum: ['always', 'never', 'any']
        }
      },
      type: 'array',
      items: [
        {
          type: 'object',
          properties: {
            html: {
              type: 'object',
              properties: {
                normal: { $ref: '#/definitions/optionValue' },
                void: { $ref: '#/definitions/optionValue' },
                component: { $ref: '#/definitions/optionValue' }
              },
              additionalProperties: false
            },
            svg: { $ref: '#/definitions/optionValue' },
            math: { $ref: '#/definitions/optionValue' }
          },
          additionalProperties: false
        }
      ],
      maxItems: 1
    },
    messages: {
      requireSelfClosing:
        'Require self-closing on {{elementType}} (<{{name}}>).',
      disallowSelfClosing:
        'Disallow self-closing on {{elementType}} (<{{name}}/>).'
    }
  },
  create(context: RuleContext) {
    const sourceCode = context.sourceCode
    const options = parseOptions(context.options[0])
    let hasInvalidEOF = false

    return utils.defineTemplateBodyVisitor(
      context,
      {
        VElement(node) {
          if (hasInvalidEOF || node.parent.type === 'VDocumentFragment') {
            return
          }

          const elementType = getElementType(node)
          const mode = options[elementType]

          if (
            mode === 'always' &&
            !node.startTag.selfClosing &&
            isEmpty(node, sourceCode)
          ) {
            context.report({
              node: node.endTag || node,
              messageId: 'requireSelfClosing',
              data: {
                elementType: ELEMENT_TYPE_MESSAGES[elementType],
                name: node.rawName
              },
              fix(fixer) {
                const tokens =
                  sourceCode.parserServices.getTemplateBodyTokenStore()
                const close = tokens.getLastToken(node.startTag)
                return close.type === 'HTMLTagClose'
                  ? fixer.replaceTextRange(
                      [close.range[0], node.range[1]],
                      /\s/u.test(sourceCode.text[close.range[0] - 1])
                        ? '/>'
                        : ' />'
                    )
                  : null
              }
            })
          }

          if (mode === 'never' && node.startTag.selfClosing) {
            context.report({
              node,
              loc: {
                start: {
                  line: node.loc.end.line,
                  column: node.loc.end.column - 2
                },
                end: node.loc.end
              },
              messageId: 'disallowSelfClosing',
              data: {
                elementType: ELEMENT_TYPE_MESSAGES[elementType],
                name: node.rawName
              },
              fix(fixer) {
                const tokens =
                  sourceCode.parserServices.getTemplateBodyTokenStore()
                const close = tokens.getLastToken(node.startTag)
                if (close.type !== 'HTMLSelfClosingTagClose') {
                  return null
                }
                if (elementType === 'VOID') {
                  return fixer.replaceText(close, '>')
                }
                // If only `close` is targeted for replacement, it conflicts with `component-name-in-template-casing`,
                // so replace the entire element.
                // return fixer.replaceText(close, `></${node.rawName}>`)
                const elementPart = sourceCode.text.slice(
                  node.range[0],
                  close.range[0]
                )
                return fixer.replaceText(
                  node,
                  `${elementPart}></${node.rawName}>`
                )
              }
            })
          }
        }
      },
      {
        Program(node) {
          hasInvalidEOF = utils.hasInvalidEOF(node)
        }
      }
    )
  }
}
