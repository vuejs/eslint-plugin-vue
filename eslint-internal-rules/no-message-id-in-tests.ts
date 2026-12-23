/**
 * @fileoverview Internal rule to check the rendered text in rule tests instead of `messageId`.
 * See https://github.com/vuejs/eslint-plugin-vue/issues/3307
 */

/**
 * Gets the name of the property that holds the given array, looking through
 * conditional expressions such as `cond ? [...] : []`.
 */
function getOwnerPropertyName(array: ArrayExpression): string | null {
  let node: ASTNode = array.parent
  while (node.type === 'ConditionalExpression') {
    node = node.parent
  }
  return node.type === 'Property' &&
    !node.computed &&
    node.key.type === 'Identifier'
    ? node.key.name
    : null
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'disallow `messageId` in the errors and suggestions of rule tests',
      categories: ['Internal']
    },
    fixable: null,
    schema: [],
    messages: {
      useMessage:
        'Use `message` with the text users see instead of `messageId`.',
      useDesc: 'Use `desc` with the text users see instead of `messageId`.'
    },
    languages: ['js/js']
  },

  create(context: RuleContext) {
    return {
      "ArrayExpression > ObjectExpression > Property[key.name='messageId']"(
        node: Property
      ) {
        const array = node.parent.parent as ArrayExpression
        const owner = getOwnerPropertyName(array)
        if (owner === 'errors') {
          context.report({ node, messageId: 'useMessage' })
        } else if (owner === 'suggestions') {
          context.report({ node, messageId: 'useDesc' })
        }
      }
    }
  }
}
