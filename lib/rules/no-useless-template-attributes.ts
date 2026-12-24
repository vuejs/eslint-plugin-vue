/**
 * @author Yosuke Ota
 * See LICENSE file in root directory for full license.
 */
import utils from '../utils/index.ts'

// https://github.com/vuejs/vue-next/blob/64e2f4643602c5980361e66674141e61ba60ef70/packages/compiler-core/src/parse.ts#L405
const SPECIAL_TEMPLATE_DIRECTIVES = new Set([
  'if',
  'else',
  'else-if',
  'for',
  'slot'
])

function getKeyName(attr: VAttribute | VDirective) {
  if (attr.directive) {
    return attr.key.name.name !== 'bind' ||
      !attr.key.argument ||
      attr.key.argument.type === 'VExpressionContainer'
      ? null
      : attr.key.argument.name
  }
  return attr.key.name
}

function isFragmentTemplateAttribute(attr: VAttribute | VDirective) {
  if (attr.directive) {
    const directiveName = attr.key.name.name
    if (
      directiveName === 'slot-scope' ||
      directiveName === 'scope' ||
      SPECIAL_TEMPLATE_DIRECTIVES.has(directiveName)
    ) {
      return true
    }
  }

  const keyName = getKeyName(attr)
  // `slot` is deprecated in Vue.js 2.6
  return keyName === 'slot'
}

function isUsedCacheDirective(attr: VDirective) {
  const name = attr.key.name.name
  if (name !== 'memo' && name !== 'once') {
    return false
  }

  const element = attr.parent.parent
  if (
    utils.hasDirective(element, 'slot') ||
    utils.hasDirective(element, 'slot-scope') ||
    utils.hasDirective(element, 'scope')
  ) {
    return false
  }

  const hasFor = utils.hasDirective(element, 'for')
  // Only the first branch of a v-if chain can cache it with v-once.
  return name === 'memo'
    ? hasFor
    : (hasFor || utils.hasDirective(element, 'if')) &&
        !utils.hasDirective(element, 'else-if') &&
        !utils.hasDirective(element, 'else')
}

export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'disallow useless attribute on `<template>`',
      categories: ['vue3-essential', 'vue2-essential'],
      url: 'https://eslint.vuejs.org/rules/no-useless-template-attributes.html'
    },
    fixable: null,
    schema: [],
    messages: {
      unexpectedAttr: 'Unexpected useless attribute on `<template>`.',
      unexpectedDir: 'Unexpected useless directive on `<template>`.'
    }
  },
  create(context: RuleContext) {
    return utils.defineTemplateBodyVisitor(context, {
      "VElement[name='template'][parent.type='VElement'] > VStartTag"(
        node: VStartTag
      ) {
        if (!node.attributes.some(isFragmentTemplateAttribute)) {
          return
        }

        for (const attr of node.attributes) {
          if (isFragmentTemplateAttribute(attr)) {
            continue
          }
          if (attr.directive && isUsedCacheDirective(attr)) {
            continue
          }
          const keyName = getKeyName(attr)
          if (keyName === 'key') {
            continue
          }
          context.report({
            node: attr,
            messageId: attr.directive ? 'unexpectedDir' : 'unexpectedAttr'
          })
        }
      }
    })
  }
}
