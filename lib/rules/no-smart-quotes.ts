/**
 * @author saroj321r-cmd
 * See LICENSE file in root directory for full license.
 */
import utils from '../utils/index.ts'

const SMART_QUOTE_RE = /[\u{2018}\u{2019}\u{201C}\u{201D}]/gu

function isSingleSmartQuote(char: string): boolean {
  return char === '\u{2018}' || char === '\u{2019}'
}

export default {
  meta: {
    type: 'layout',
    docs: {
      description: 'disallow the use of smart quotes in `<template>`',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/no-smart-quotes.html'
    },
    fixable: 'code',
    schema: [],
    messages: {
      unexpected: 'Smart quotes are disallowed. Use straight quotes instead.'
    }
  },
  create(context: RuleContext): RuleListener {
    const sourceCode = context.sourceCode

    function reportSmartQuotes(
      node: ASTNode,
      getReplacement: (char: string) => string
    ): void {
      const text = sourceCode.getText(node)
      const baseIndex = node.range[0]
      SMART_QUOTE_RE.lastIndex = 0

      let match: RegExpExecArray | null
      while ((match = SMART_QUOTE_RE.exec(text)) !== null) {
        const char = match[0]
        const start = baseIndex + match.index
        const end = start + char.length
        const replacement = getReplacement(char)

        context.report({
          node,
          loc: {
            start: sourceCode.getLocFromIndex(start),
            end: sourceCode.getLocFromIndex(end)
          },
          messageId: 'unexpected',
          fix(fixer) {
            return fixer.replaceTextRange([start, end], replacement)
          }
        })
      }
    }

    return utils.defineTemplateBodyVisitor(context, {
      VText(node: VText) {
        reportSmartQuotes(node, (char) =>
          isSingleSmartQuote(char) ? "'" : '"'
        )
      },
      VLiteral(node: VLiteral) {
        const text = sourceCode.getText(node)
        const quote = text[0]
        const isDoubleQuoted = quote === '"'
        const isSingleQuoted = quote === "'"

        reportSmartQuotes(node, (char) => {
          if (isSingleSmartQuote(char)) {
            return isDoubleQuoted ? "'" : '&apos;'
          }
          return isSingleQuoted ? '"' : '&quot;'
        })
      },
      Literal(node: Literal) {
        if (typeof node.value !== 'string') {
          return
        }
        const raw = node.raw ?? sourceCode.getText(node)
        const quote = raw[0]

        reportSmartQuotes(node, (char) => {
          if (isSingleSmartQuote(char)) {
            return quote === "'" ? String.raw`\'` : "'"
          }
          return quote === '"' ? String.raw`\"` : '"'
        })
      },
      TemplateElement(node: TemplateElement) {
        reportSmartQuotes(node, (char) =>
          isSingleSmartQuote(char) ? "'" : '"'
        )
      }
    })
  }
}
