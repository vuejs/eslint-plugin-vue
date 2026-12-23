/**
 * @fileoverview disallow usage of `this` in template.
 * @author Armano
 */
import utils from '../utils/index.ts'
import jsReserved from '../utils/js-reserved.json' with { type: 'json' }

const RESERVED_NAMES = new Set(jsReserved)

/**
 * Iterate the names that the given binding pattern declares.
 */
function* iteratePatternNames(pattern: ASTNode | null): Iterable<string> {
  switch (pattern?.type) {
    case 'Identifier': {
      yield pattern.name
      break
    }
    case 'ObjectPattern': {
      for (const property of pattern.properties) {
        yield* iteratePatternNames(
          property.type === 'Property' ? property.value : property
        )
      }
      break
    }
    case 'ArrayPattern': {
      for (const element of pattern.elements) {
        yield* iteratePatternNames(element)
      }
      break
    }
    case 'AssignmentPattern': {
      yield* iteratePatternNames(pattern.left)
      break
    }
    case 'RestElement': {
      yield* iteratePatternNames(pattern.argument)
      break
    }
  }
}

/**
 * Iterate the names that the given statement declares.
 */
function* iterateDeclarationNames(statement: ASTNode | null): Iterable<string> {
  switch (statement?.type) {
    case 'VariableDeclaration': {
      for (const declarator of statement.declarations) {
        yield* iteratePatternNames(declarator.id)
      }
      break
    }
    case 'FunctionDeclaration':
    case 'ClassDeclaration': {
      yield* iteratePatternNames(statement.id)
      break
    }
  }
}

/**
 * Iterate the names of the variables whose scope is the given node.
 */
function* iterateScopeVariableNames(node: ASTNode): Iterable<string> {
  switch (node.type) {
    case 'FunctionExpression':
    case 'FunctionDeclaration':
    case 'ArrowFunctionExpression': {
      if (node.type === 'FunctionExpression') {
        yield* iteratePatternNames(node.id ?? null)
      }
      for (const param of node.params) {
        yield* iteratePatternNames(param)
      }
      break
    }
    case 'BlockStatement':
    case 'VOnExpression': {
      for (const statement of node.body) {
        yield* iterateDeclarationNames(statement)
      }
      break
    }
    case 'ForStatement': {
      yield* iterateDeclarationNames(node.init)
      break
    }
    case 'ForInStatement':
    case 'ForOfStatement': {
      yield* iterateDeclarationNames(node.left)
      break
    }
    case 'CatchClause': {
      yield* iteratePatternNames(node.param)
      break
    }
  }
}

/**
 * Check whether the expression that contains the given node declares a variable
 * with the given name that is visible from the node.
 */
function isShadowedInExpression(node: ASTNode, name: string): boolean {
  let current: ASTNode | null = node
  while (current && current.type !== 'VExpressionContainer') {
    for (const variableName of iterateScopeVariableNames(current)) {
      if (variableName === name) {
        return true
      }
    }
    current = current.parent as ASTNode | null
  }
  return false
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'disallow usage of `this` in template',
      categories: ['vue3-recommended', 'vue2-recommended'],
      url: 'https://eslint.vuejs.org/rules/this-in-template.html'
    },
    fixable: 'code',
    schema: [
      {
        enum: ['always', 'never']
      }
    ],
    messages: {
      unexpected: "Unexpected usage of 'this'.",
      expected: "Expected 'this'."
    }
  },

  /**
   * Creates AST event handlers for this-in-template.
   */
  create(context: RuleContext): RuleListener {
    const options = context.options[0] === 'always' ? 'always' : 'never'
    interface ScopeStack {
      parent: ScopeStack | null
      nodes: Identifier[]
    }

    let scopeStack: ScopeStack | null = null

    return utils.defineTemplateBodyVisitor(context, {
      VElement(node: VElement) {
        scopeStack = {
          parent: scopeStack,
          nodes: scopeStack
            ? [...scopeStack.nodes] // make copy
            : []
        }
        if (node.variables) {
          for (const variable of node.variables) {
            const varNode = variable.id
            const name = varNode.name
            if (scopeStack.nodes.every((node) => node.name !== name)) {
              // Prevent adding duplicates
              scopeStack.nodes.push(varNode)
            }
          }
        }
      },
      'VElement:exit'() {
        scopeStack &&= scopeStack.parent
      },
      ...(options === 'never'
        ? {
            'VExpressionContainer MemberExpression > ThisExpression'(
              node: ThisExpression & { parent: MemberExpression }
            ) {
              if (!scopeStack) {
                return
              }
              const propertyName = utils.getStaticPropertyName(node.parent)
              if (
                !propertyName ||
                scopeStack.nodes.some((el) => el.name === propertyName) ||
                isShadowedInExpression(node, propertyName) ||
                RESERVED_NAMES.has(propertyName) || // this.class | this['class']
                /^\d.*$|[^\w$]/.test(propertyName) // this['0aaaa'] | this['foo-bar bas']
              ) {
                return
              }

              context.report({
                node,
                loc: node.loc,
                fix(fixer) {
                  // node.parent should be some code like `this.test`, `this?.['result']`
                  return fixer.replaceText(node.parent, propertyName)
                },
                messageId: 'unexpected'
              })
            }
          }
        : {
            VExpressionContainer(node: VExpressionContainer) {
              if (!scopeStack || node.parent.type === 'VDirectiveKey') {
                // We cannot use `.` in dynamic arguments because the right of the `.` becomes a modifier.
                // For example, In `:[this.prop]` case, `:[this` is an argument and `prop]` is a modifier.
                return
              }
              if (node.references) {
                for (const reference of node.references) {
                  if (
                    scopeStack.nodes.every(
                      (el) => el.name !== reference.id.name
                    )
                  ) {
                    context.report({
                      node: reference.id,
                      loc: reference.id.loc,
                      messageId: 'expected',
                      fix(fixer) {
                        return fixer.insertTextBefore(reference.id, 'this.')
                      }
                    })
                  }
                }
              }
            }
          })
    })
  }
}
