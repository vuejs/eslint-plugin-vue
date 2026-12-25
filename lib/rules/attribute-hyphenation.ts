/**
 * @fileoverview Define a style for the props casing in templates.
 * @author Armano
 */
import utils from '../utils/index.ts'
import { getExactConverter } from '../utils/casing.ts'
import { isRegExp, toRegExpGroupMatcher } from '../utils/regexp.ts'
import svgAttributes from '../utils/svg-attributes-weird-case.json' with { type: 'json' }

function getAttributeName(node: VDirective | VAttribute): string | null {
  if (!node.directive) {
    return node.key.rawName
  }

  // Vue 3 uses the names of `.prop` and `.attr` bindings as is
  if (
    node.key.name.name === 'bind' &&
    node.key.modifiers.some(
      (modifier) => modifier.name === 'prop' || modifier.name === 'attr'
    )
  ) {
    return null
  }

  return (node.key.name.name === 'bind' || node.key.name.name === 'model') &&
    node.key.argument &&
    node.key.argument.type === 'VIdentifier'
    ? node.key.argument.rawName
    : null
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'enforce attribute naming style on custom components in template',
      categories: ['vue3-strongly-recommended', 'vue2-strongly-recommended'],
      url: 'https://eslint.vuejs.org/rules/attribute-hyphenation.html'
    },
    fixable: 'code',
    schema: [
      {
        enum: ['always', 'never']
      },
      {
        type: 'object',
        properties: {
          ignore: {
            type: 'array',
            items: {
              allOf: [
                { type: 'string' },
                { not: { type: 'string', pattern: ':exit$' } },
                { not: { type: 'string', pattern: String.raw`^\s*$` } }
              ]
            },
            uniqueItems: true
          },
          ignoreTags: {
            type: 'array',
            items: { type: 'string' },
            uniqueItems: true
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      mustBeHyphenated: "Attribute '{{text}}' must be hyphenated.",
      cannotBeHyphenated: "Attribute '{{text}}' can't be hyphenated."
    }
  },
  create(context: RuleContext) {
    const sourceCode = context.sourceCode
    const option = context.options[0]
    const optionsPayload = context.options[1]
    const shouldUseHyphenated = option !== 'never'
    const isIgnoredTagName = toRegExpGroupMatcher(optionsPayload?.ignoreTags)
    const ignore: string[] = optionsPayload?.ignore ?? []
    const ignoredAttributes = [
      'data-',
      'aria-',
      'slot-scope',
      ...svgAttributes,
      ...ignore.filter((name) => !isRegExp(name))
    ]
    const matchesIgnorePattern = toRegExpGroupMatcher(
      ignore.filter((name) => isRegExp(name))
    )

    const caseConverter = getExactConverter(
      shouldUseHyphenated ? 'kebab-case' : 'camelCase'
    )

    function reportIssue(node: VDirective | VAttribute, name: string) {
      const text = sourceCode.getText(node.key)

      context.report({
        node: node.key,
        loc: node.loc,
        messageId: shouldUseHyphenated
          ? 'mustBeHyphenated'
          : 'cannotBeHyphenated',
        data: {
          text
        },
        fix: (fixer) =>
          text.includes('_') || text.endsWith('.sync') || /^[A-Z]/.test(name)
            ? null
            : fixer.replaceText(
                node.key,
                text.replace(name, () => caseConverter(name))
              )
      })
    }

    function isIgnoredAttribute(value: string) {
      const isIgnored =
        ignoredAttributes.some((attr) => value.includes(attr)) ||
        matchesIgnorePattern(value)

      if (isIgnored) {
        return true
      }

      return shouldUseHyphenated
        ? value.toLowerCase() === value
        : !/-/.test(value)
    }

    return utils.defineTemplateBodyVisitor(context, {
      VAttribute(node) {
        const element = node.parent.parent
        if (
          (!utils.isCustomComponent(element) && element.name !== 'slot') ||
          isIgnoredTagName(element.rawName)
        )
          return

        const name = getAttributeName(node)
        if (name === null || isIgnoredAttribute(name)) return

        reportIssue(node, name)
      }
    })
  }
}
