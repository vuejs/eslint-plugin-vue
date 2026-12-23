/**
 * @fileoverview Disallow unused refs.
 * @author Yosuke Ota
 */
import { ReferenceTracker } from '@eslint-community/eslint-utils'
import utils from '../utils/index.ts'

/**
 * Extract names from references objects.
 */
function getReferences(references: VReference[]) {
  return references.filter((ref) => ref.variable == null).map((ref) => ref.id)
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'disallow unused refs',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/no-unused-refs.html'
    },
    fixable: null,
    schema: [],
    messages: {
      unused: "'{{name}}' is defined as ref, but never used."
    }
  },
  create(context: RuleContext) {
    const usedRefs = new Set<string>()
    const useTemplateRefCalls = new Set<ESNode>()

    const defineRefs: VLiteral[] = []
    let hasUnknown = false

    /**
     * Report all unused refs.
     */
    function reportUnusedRefs() {
      for (const defineRef of defineRefs) {
        if (usedRefs.has(defineRef.value)) {
          continue
        }

        context.report({
          node: defineRef,
          messageId: 'unused',
          data: {
            name: defineRef.value
          }
        })
      }
    }

    /**
     * Extract the use ref names for ObjectPattern.
     */
    function extractUsedForObjectPattern(node: ObjectPattern): void {
      for (const prop of node.properties) {
        if (prop.type === 'Property') {
          const name = utils.getStaticPropertyName(prop)
          if (name) {
            usedRefs.add(name)
          } else {
            hasUnknown = true
            return
          }
        } else {
          hasUnknown = true
          return
        }
      }
    }
    /**
     * Extract the use ref names.
     */
    function extractUsedForPattern(
      refsNode: Identifier | MemberExpression
    ): void {
      let node: Identifier | MemberExpression | ChainExpression = refsNode
      while (node.parent.type === 'ChainExpression') {
        node = node.parent
      }
      const parent = node.parent
      switch (parent.type) {
        case 'AssignmentExpression': {
          if (parent.right === node) {
            if (parent.left.type === 'ObjectPattern') {
              // `({foo} = $refs)`
              extractUsedForObjectPattern(parent.left)
            } else if (parent.left.type === 'Identifier') {
              // `foo = $refs`
              hasUnknown = true
            }
          }
          break
        }
        case 'VariableDeclarator': {
          if (parent.init === node) {
            if (parent.id.type === 'ObjectPattern') {
              // `const {foo} = $refs`
              extractUsedForObjectPattern(parent.id)
            } else if (parent.id.type === 'Identifier') {
              // `const foo = $refs`
              hasUnknown = true
            }
          }
          break
        }
        case 'MemberExpression': {
          if (parent.object === node) {
            // `$refs.foo`
            const name = utils.getStaticPropertyName(parent)
            if (name) {
              usedRefs.add(name)
            } else {
              hasUnknown = true
            }
          }
          break
        }
        case 'CallExpression': {
          const argIndex = parent.arguments.indexOf(node)
          if (argIndex !== -1) {
            // `foo($refs)`
            hasUnknown = true
          }
          break
        }
        case 'ForInStatement':
        case 'ReturnStatement': {
          hasUnknown = true
          break
        }
      }
    }

    return utils.defineTemplateBodyVisitor(
      context,
      {
        VExpressionContainer(node: VExpressionContainer) {
          if (hasUnknown) {
            return
          }
          for (const id of getReferences(node.references)) {
            if (id.name !== '$refs') {
              continue
            }
            extractUsedForPattern(id)
          }
        },
        'VAttribute[directive=false]'(node: VAttribute) {
          if (hasUnknown) {
            return
          }
          if (node.key.name === 'ref' && node.value != null) {
            defineRefs.push(node.value)
          }
        },
        "VElement[parent.type!='VElement']:exit"() {
          if (hasUnknown) {
            return
          }
          reportUnusedRefs()
        }
      },
      utils.compositingVisitors(
        utils.isScriptSetup(context)
          ? {
              Program() {
                const globalScope = context.sourceCode.scopeManager.globalScope
                if (!globalScope) {
                  return
                }
                for (const variable of globalScope.variables) {
                  if (variable.defs.length > 0) {
                    usedRefs.add(variable.name)
                  }
                }
                const moduleScope = globalScope.childScopes.find(
                  (scope) => scope.type === 'module'
                )
                if (!moduleScope) {
                  return
                }
                for (const variable of moduleScope.variables) {
                  if (variable.defs.length > 0) {
                    usedRefs.add(variable.name)
                  }
                }
              }
            }
          : {},
        utils.defineVueVisitor(context, {
          onVueObjectEnter(node) {
            const setupProperties = utils.iterateProperties(
              node,
              new Set(['setup'])
            )
            for (const prop of setupProperties) {
              usedRefs.add(prop.name)
            }
          }
        }),
        {
          Program(program) {
            const tracker = new ReferenceTracker(
              utils.getScope(context, program)
            )
            const references = utils.iterateReferencesTraceMap(tracker, {
              useTemplateRef: {
                [ReferenceTracker.CALL]: true
              }
            })
            for (const { node } of references) {
              useTemplateRefCalls.add(node)
            }
          },
          Identifier(id) {
            if (hasUnknown || id.name !== '$refs') {
              return
            }
            if (
              id.parent.type === 'Property' &&
              id.parent.key === id &&
              !id.parent.computed &&
              id.parent.parent.type === 'ObjectPattern'
            ) {
              const value = id.parent.value
              if (value.type === 'ObjectPattern') {
                // `const { $refs: { foo } } = this`
                extractUsedForObjectPattern(value)
              } else if (!id.parent.shorthand) {
                // `const { $refs: refs } = this`
                hasUnknown = true
              }
              return
            }
            const refsNode: Identifier | MemberExpression =
              id.parent.type === 'MemberExpression' && id.parent.property === id
                ? id.parent // `this.$refs.foo`
                : id
            extractUsedForPattern(refsNode)
          },
          CallExpression(callExpression) {
            const firstArgument = callExpression.arguments[0]
            if (
              !firstArgument ||
              !utils.isStringLiteral(firstArgument) ||
              !(
                useTemplateRefCalls.has(callExpression) ||
                // Keep accepting a bare `useTemplateRef` (e.g. auto-imported)
                (callExpression.callee.type === 'Identifier' &&
                  callExpression.callee.name === 'useTemplateRef')
              )
            ) {
              return
            }
            const name = utils.getStringLiteralValue(firstArgument)
            if (name !== null) {
              usedRefs.add(name)
            }
          }
        }
      )
    )
  }
}
