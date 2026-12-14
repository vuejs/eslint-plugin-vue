import type { Scope } from 'eslint'

/**
 * Gets the scope for the current node
 */
export function getScope(
  context: RuleContext,
  currentNode: ESNode
): Scope.Scope {
  // On Program node, get the outermost scope to avoid return Node.js special function scope or ES modules scope.
  const isInner = currentNode.type !== 'Program'
  const scopeManager = context.sourceCode.scopeManager

  let node: ESNode | null = currentNode
  for (; node; node = node.parent as ESNode | null) {
    const scope = scopeManager.acquire(node, isInner)

    if (scope) {
      return scope.type === 'function-expression-name'
        ? scope.childScopes[0]
        : scope
    }
  }

  return scopeManager.scopes[0]
}

/**
 * Checks whether the given variable only exists in the type space.
 * e.g. `type Foo = {}`, `interface Foo {}`, `import type { Foo } from './foo'`
 * Vue creates no template binding for them, so they cannot be referenced
 * from the template.
 */
export function isTypeOnlyVariable(variable: Variable): boolean {
  return (
    // e.g. `type Foo = {}`, `interface Foo {}`
    (variable.isTypeVariable && !variable.isValueVariable) ||
    (variable.defs.length > 0 &&
      // Type-only imports have `isValueVariable` set to true,
      // so the actual nodes need to be checked.
      variable.defs.every(
        (def) =>
          def.type === 'ImportBinding' &&
          // e.g. `import type Foo from './foo'`
          (def.parent.importKind === 'type' ||
            // e.g. `import { type Foo } from './foo'`
            (def.node.type === 'ImportSpecifier' &&
              def.node.importKind === 'type'))
      ))
  )
}
