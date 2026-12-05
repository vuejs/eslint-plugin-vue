/**
 * @fileoverview Prevents boolean defaults from being set
 * @author Hiroki Osame
 */
import utils from '../utils/index.ts'
import type { ComponentProp, ComponentObjectProp } from '../utils/index.ts'

function getValueNodeBooleanType(
  value: Expression | undefined
): 'single' | 'multiple' | null {
  if (!value) {
    return null
  }
  if (value.type === 'Identifier' && value.name === 'Boolean') {
    return 'single'
  }
  if (value.type === 'ArrayExpression') {
    const elements = value.elements.filter(utils.isDef)
    if (
      elements.some(
        (element) => element.type === 'Identifier' && element.name === 'Boolean'
      )
    ) {
      return elements.length === 1 ? 'single' : 'multiple'
    }
  }
  return null
}

/**
 * Detects whether given prop node is a Boolean
 */
function getBooleanPropType(
  prop: ComponentObjectProp
): 'single' | 'multiple' | null {
  const value = utils.skipTSAsExpression(prop.value)
  return (
    getValueNodeBooleanType(value) ??
    (value.type === 'ObjectExpression'
      ? getValueNodeBooleanType(utils.findProperty(value, 'type')?.value)
      : null)
  )
}

function isUndefinedIdentifier(node: Expression) {
  return node.type === 'Identifier' && node.name === 'undefined'
}

function getDefaultNode(propDefValue: ObjectExpression) {
  return utils.findProperty(propDefValue, 'default')
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'disallow boolean defaults',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/no-boolean-default.html'
    },
    fixable: null,
    schema: [
      {
        enum: ['default-false', 'no-default']
      },
      {
        type: 'object',
        properties: {
          allowUndefined: {
            type: 'boolean'
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      noBooleanDefault:
        'Boolean prop should not set a default (Vue defaults it to false).',
      defaultFalse: 'Boolean prop should only be defaulted to false.'
    }
  },
  create(context: RuleContext) {
    const booleanType = context.options[0] || 'no-default'
    const shouldAllowUndefined = context.options[1]?.allowUndefined === true
    function processProp(
      prop: ComponentProp,
      otherDefaultProvider: (propName: string) => Expression[]
    ) {
      if (prop.type === 'object') {
        const propBooleanType = getBooleanPropType(prop)
        if (!propBooleanType) {
          return
        }
        const isMultipleTypes = propBooleanType === 'multiple'
        if (prop.value.type === 'ObjectExpression') {
          const defaultNode = getDefaultNode(prop.value)
          if (defaultNode) {
            verifyDefaultExpression(defaultNode.value, isMultipleTypes)
          }
        }
        if (prop.propName != null) {
          for (const defaultNode of otherDefaultProvider(prop.propName)) {
            verifyDefaultExpression(defaultNode, isMultipleTypes)
          }
        }
      } else if (prop.type === 'type') {
        if (!prop.types.includes('Boolean')) {
          return
        }
        const isMultipleTypes = prop.types.length > 1
        for (const defaultNode of otherDefaultProvider(prop.propName)) {
          verifyDefaultExpression(defaultNode, isMultipleTypes)
        }
      }
    }
    function processProps(
      props: ComponentProp[],
      otherDefaultProvider: (propName: string) => Expression[]
    ) {
      for (const prop of props) {
        processProp(prop, otherDefaultProvider)
      }
    }

    function verifyDefaultExpression(
      defaultNode: Expression,
      isMultipleTypes: boolean
    ) {
      if (shouldAllowUndefined && isUndefinedIdentifier(defaultNode)) {
        return
      }
      if (
        isMultipleTypes &&
        (defaultNode.type !== 'Literal' ||
          typeof defaultNode.value !== 'boolean')
      ) {
        return
      }
      switch (booleanType) {
        case 'no-default': {
          context.report({
            node: defaultNode,
            messageId: 'noBooleanDefault'
          })
          break
        }

        case 'default-false': {
          if (defaultNode.type !== 'Literal' || defaultNode.value !== false) {
            context.report({
              node: defaultNode,
              messageId: 'defaultFalse'
            })
          }
          break
        }
      }
    }
    return utils.compositingVisitors(
      utils.executeOnVueComponent(context, (obj) => {
        processProps(utils.getComponentPropsFromOptions(obj), () => [])
      }),
      utils.defineScriptSetupVisitor(context, {
        onDefinePropsEnter(node, props) {
          const { props: defaultsByWithDefaults } =
            utils.getWithDefaultsPropExpressions(context, node)
          const defaultsByAssignmentPatterns =
            utils.getDefaultPropExpressionsForPropsDestructure(node)
          processProps(props, (propName) =>
            [
              defaultsByWithDefaults[propName],
              defaultsByAssignmentPatterns[propName]?.expression
            ].filter(utils.isDef)
          )
        }
      })
    )
  }
}
