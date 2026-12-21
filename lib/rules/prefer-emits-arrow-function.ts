/**
 * @author Pra-j
 * See LICENSE file in root directory for full license.
 */
import type { TSESTree } from '@typescript-eslint/types'
import type { ComponentEmit, ComponentObjectEmit } from '../utils/index.ts'
import {
  isOpeningParenToken,
  isOpeningBracketToken
} from '@eslint-community/eslint-utils'
import utils from '../utils/index.ts'

/**
 * Gets the explicit `this` parameter of the given function.
 */
function getThisParameter(
  node: FunctionExpression
): TSESTree.Identifier | null {
  const param = node.params[0] as TSESTree.Parameter | undefined
  return param && param.type === 'Identifier' && param.name === 'this'
    ? param
    : null
}

/**
 * Checks whether the given function has an explicit `this` parameter typed as `undefined`.
 */
function hasUndefinedThisParameter(node: FunctionExpression): boolean {
  const param = getThisParameter(node)
  return (
    param != null &&
    param.typeAnnotation != null &&
    param.typeAnnotation.typeAnnotation.type === 'TSUndefinedKeyword'
  )
}

/**
 * Checks whether the given function has any type annotations.
 */
function hasTypeAnnotations(node: FunctionExpression): boolean {
  const tsNode = node as unknown as TSESTree.FunctionExpression
  return (
    tsNode.returnType != null ||
    tsNode.typeParameters != null ||
    tsNode.params.some(
      (param) => 'typeAnnotation' in param && param.typeAnnotation != null
    )
  )
}

/**
 * Checks whether the current file is written in TypeScript.
 */
function isTypeScriptCode(context: RuleContext): boolean {
  const filename = context.filename
  if (utils.isTypeScriptFile(filename)) {
    return true
  }
  if (!utils.isVueFile(filename)) {
    return false
  }
  const sourceCode = context.sourceCode
  const documentFragment =
    sourceCode.parserServices.getDocumentFragment &&
    sourceCode.parserServices.getDocumentFragment()
  return Boolean(
    documentFragment &&
    documentFragment.children.some(
      (element) =>
        utils.isVElement(element) &&
        element.name === 'script' &&
        (utils.hasAttribute(element, 'lang', 'ts') ||
          utils.hasAttribute(element, 'lang', 'tsx'))
    )
  )
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'enforce using arrow functions for emits validators',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/prefer-emits-arrow-function.html'
    },
    fixable: 'code',
    hasSuggestions: true,
    schema: [],
    messages: {
      preferArrowFunction:
        'Use an arrow function for the "{{name}}" emits validator.',
      convertToArrowFunction: 'Convert to an arrow function.',
      addThisParameter: 'Add an explicit `this: undefined` parameter.',
      changeThisParameterType: 'Change the type of `this` to `undefined`.'
    }
  },
  create(context: RuleContext) {
    type EmitValidator = ComponentObjectEmit & { value: FunctionExpression }

    const sourceCode = context.sourceCode
    const isTypeScript = isTypeScriptCode(context)
    const emitValidators = new Map<FunctionExpression, EmitValidator>()

    interface ScopeStack {
      upper: ScopeStack | null
      /** Whether `this`, `super` or `new.target` of the function is used */
      isFunctionContextUsed: boolean
    }
    let scopeStack: ScopeStack | null = null

    function processEmits(emits: ComponentEmit[]) {
      for (const emit of emits) {
        if (
          emit.type !== 'object' ||
          emit.node.kind !== 'init' ||
          emit.value.type !== 'FunctionExpression' ||
          hasUndefinedThisParameter(emit.value)
        ) {
          continue
        }
        emitValidators.set(emit.value, emit as EmitValidator)
      }
    }

    /**
     * Gets the token that starts the function signature, i.e. `<` or `(`.
     */
    function getSignatureStartToken(node: FunctionExpression): Token {
      const tsNode = node as unknown as TSESTree.FunctionExpression
      return tsNode.typeParameters
        ? sourceCode.getFirstToken(tsNode.typeParameters as never)
        : sourceCode.getFirstToken(node, isOpeningParenToken)!
    }

    /**
     * Gets the opening parenthesis of the parameter list.
     */
    function getOpeningParenToken(node: FunctionExpression): Token {
      const tsNode = node as unknown as TSESTree.FunctionExpression
      return tsNode.typeParameters
        ? sourceCode.getTokenAfter(tsNode.typeParameters as never)!
        : sourceCode.getFirstToken(node, isOpeningParenToken)!
    }

    function canConvertToArrowFunction(
      node: FunctionExpression,
      isFunctionContextUsed: boolean
    ): boolean {
      if (
        isFunctionContextUsed ||
        node.generator ||
        node.id ||
        getThisParameter(node)
      ) {
        return false
      }
      const argumentsVariable = utils
        .getScope(context, node)
        .set.get('arguments')
      return !argumentsVariable || argumentsVariable.references.length === 0
    }

    function convertToArrowFunction(
      fixer: RuleFixer,
      { node: property, value: node }: EmitValidator
    ): Fix[] {
      const signatureStart = getSignatureStartToken(node)
      const signatureEnd = sourceCode.getTokenBefore(node.body)!
      const fixes: Fix[] = []

      if (property.method) {
        // `async key() {}` -> `key: async () => {}`
        const keyStart = property.computed
          ? sourceCode.getTokenBefore(property.key, isOpeningBracketToken)!
          : sourceCode.getFirstToken(property.key)
        const keyEnd = sourceCode.getTokenBefore(signatureStart)!
        if (keyStart.range[0] > property.range[0]) {
          fixes.push(fixer.removeRange([property.range[0], keyStart.range[0]]))
        }
        fixes.push(
          fixer.replaceTextRange(
            [keyEnd.range[1], signatureStart.range[0]],
            node.async ? ': async ' : ': '
          )
        )
      } else {
        // `key: function () {}` -> `key: () => {}`
        const functionToken = sourceCode.getFirstToken(node, {
          skip: node.async ? 1 : 0
        })!
        fixes.push(
          fixer.removeRange([functionToken.range[0], signatureStart.range[0]])
        )
      }

      fixes.push(fixer.insertTextAfter(signatureEnd, ' =>'))
      return fixes
    }

    function getThisParameterSuggestion(node: FunctionExpression) {
      const thisParam = getThisParameter(node)
      if (thisParam) {
        const typeAnnotation = thisParam.typeAnnotation
        return {
          messageId: 'changeThisParameterType',
          fix: (fixer: RuleFixer) =>
            typeAnnotation
              ? fixer.replaceText(
                  typeAnnotation.typeAnnotation as never,
                  'undefined'
                )
              : fixer.insertTextAfter(thisParam as never, ': undefined')
        }
      }
      return {
        messageId: 'addThisParameter',
        fix: (fixer: RuleFixer) =>
          fixer.insertTextAfter(
            getOpeningParenToken(node),
            node.params.length > 0 ? 'this: undefined, ' : 'this: undefined'
          )
      }
    }

    function verify(emit: EmitValidator, isFunctionContextUsed: boolean) {
      const node = emit.value
      const isConvertible = canConvertToArrowFunction(
        node,
        isFunctionContextUsed
      )
      const hasTypeInfo = isTypeScript || hasTypeAnnotations(node)

      context.report({
        node: emit.node,
        messageId: 'preferArrowFunction',
        data: {
          name: emit.emitName || 'Unknown'
        },
        fix:
          isConvertible && !hasTypeInfo
            ? (fixer) => convertToArrowFunction(fixer, emit)
            : null,
        suggest: hasTypeInfo
          ? [
              ...(isConvertible
                ? [
                    {
                      messageId: 'convertToArrowFunction',
                      fix: (fixer: RuleFixer) =>
                        convertToArrowFunction(fixer, emit)
                    }
                  ]
                : []),
              getThisParameterSuggestion(node)
            ]
          : []
      })
    }

    function markFunctionContextUsed() {
      if (scopeStack) {
        scopeStack.isFunctionContextUsed = true
      }
    }

    return utils.compositingVisitors(
      utils.defineVueVisitor(context, {
        onVueObjectEnter(obj: ObjectExpression) {
          processEmits(utils.getComponentEmitsFromOptions(obj))
        }
      }),
      {
        'FunctionExpression, FunctionDeclaration'() {
          scopeStack = {
            upper: scopeStack,
            isFunctionContextUsed: false
          }
        },
        ThisExpression: markFunctionContextUsed,
        Super: markFunctionContextUsed,
        'MetaProperty[meta.name="new"]': markFunctionContextUsed,
        'FunctionExpression, FunctionDeclaration:exit'(
          node: FunctionExpression | FunctionDeclaration
        ) {
          if (!scopeStack) {
            return
          }
          const emit =
            node.type === 'FunctionExpression' && emitValidators.get(node)
          if (emit) {
            verify(emit, scopeStack.isFunctionContextUsed)
          }
          scopeStack = scopeStack.upper
        }
      }
    )
  }
}
