/**
 * @author Yosuke Ota
 * issue https://github.com/vuejs/eslint-plugin-vue/issues/250
 */
import utils from '../utils/index.ts'
import { getChecker, getExactConverter, pascalCase } from '../utils/casing.ts'
import { toRegExpGroupMatcher, isRegExp } from '../utils/regexp.ts'

const allowedCaseOptions = ['PascalCase', 'kebab-case']
const defaultCase = 'PascalCase'

// Vue also treats these tags as native (vuejs/core, packages/shared/src/domTagConfig.ts).
const additionalNativeTags = new Set([
  'param',
  'color-profile',
  'discard',
  'hatch',
  'hatchpath',
  'mesh',
  'meshgradient',
  'meshpatch',
  'meshrow',
  'solidcolor',
  'unknown',
  'maligngroup',
  'malignmark',
  'mfraction',
  'mglyph',
  'mlabeledtr',
  'mlongdiv',
  'mscarries',
  'mscarry',
  'msgroup',
  'msline',
  'msrow',
  'mstack',
  'none'
])

/**
 * Checks whether the given variable is the type-only import object.
 */
function isTypeOnlyImport(variable: Variable): boolean {
  return (
    variable.defs.length > 0 &&
    variable.defs.every(
      (def) =>
        def.type === 'ImportBinding' &&
        (def.parent.importKind === 'type' || // check for `import type Foo from './xxx'`
          (def.node.type === 'ImportSpecifier' &&
            def.node.importKind === 'type')) // check for `import { type Foo } from './xxx'`
    )
  )
}

/**
 * Gets the component name of the given tag name, i.e. the part before the
 * first dot for a namespaced component (e.g. `Form` of `Form.Input`).
 */
function getComponentName(rawName: string): string {
  return rawName.split('.', 1)[0]
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'enforce specific casing for the component naming style in template',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/component-name-in-template-casing.html'
    },
    fixable: 'code',
    schema: [
      {
        enum: allowedCaseOptions
      },
      {
        type: 'object',
        properties: {
          globals: {
            type: 'array',
            items: { type: 'string' },
            uniqueItems: true
          },
          ignores: {
            type: 'array',
            items: { type: 'string' },
            uniqueItems: true
          },
          registeredComponentsOnly: {
            type: 'boolean'
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      incorrectCase: 'Component name "{{name}}" is not {{caseType}}.'
    }
  },
  create(context: RuleContext) {
    const caseOption = context.options[0]
    const options = context.options[1] || {}
    const caseType = allowedCaseOptions.includes(caseOption)
      ? caseOption
      : defaultCase
    const isIgnored = toRegExpGroupMatcher(options.ignores)

    const globalStrings = []
    const globalPatterns = []
    const globals = options.globals || []
    for (const global of globals) {
      if (isRegExp(global)) {
        globalPatterns.push(global)
      } else {
        globalStrings.push(global)
      }
    }

    const isGlobalPattern = toRegExpGroupMatcher(globalPatterns)
    const shouldCheckRegisteredComponentsOnly =
      options.registeredComponentsOnly !== false
    const sourceCode = context.sourceCode
    const tokens =
      sourceCode.parserServices.getTemplateBodyTokenStore &&
      sourceCode.parserServices.getTemplateBodyTokenStore()

    const propNames = new Set<string>()
    const registeredComponents = new Set<string>(globalStrings.map(pascalCase))

    if (utils.isScriptSetup(context)) {
      // For <script setup>
      const globalScope = context.sourceCode.scopeManager.globalScope
      if (globalScope) {
        // Only check find the import module
        const moduleScope = globalScope.childScopes.find(
          (scope) => scope.type === 'module'
        )
        const moduleVariables = (moduleScope && moduleScope.variables) || []
        for (const variable of moduleVariables) {
          if (!isTypeOnlyImport(variable)) {
            registeredComponents.add(variable.name)
          }
        }
      }
    }

    function isNativeTag(name: string) {
      return (
        utils.isHtmlWellKnownElementName(name) ||
        utils.isSvgWellKnownElementName(name) ||
        utils.isMathWellKnownElementName(name) ||
        additionalNativeTags.has(name)
      )
    }

    function resolveName(name: string) {
      return utils
        .getRegisteredComponentNameCandidates(name)
        .find(
          (candidate) =>
            registeredComponents.has(candidate) || propNames.has(candidate)
        )
    }

    /**
     * Checks whether the given node is the verification target node.
     */
    function isVerifyTarget(node: VElement): boolean {
      if (
        isIgnored(node.rawName) ||
        (!utils.isHtmlElementNode(node) &&
          !utils.isSvgElementNode(node) &&
          !utils.isMathElementNode(node)) ||
        isNativeTag(node.rawName) ||
        utils.isVueBuiltInElementName(node.rawName)
      ) {
        return false
      }

      // If the user specifies registeredComponentsOnly as false, it checks all component tags.
      return shouldCheckRegisteredComponentsOnly
        ? registeredComponents.has(
            pascalCase(getComponentName(node.rawName))
          ) || isGlobalPattern(node.rawName)
        : true
    }

    let hasInvalidEOF = false

    return utils.defineTemplateBodyVisitor(
      context,
      {
        VElement(node) {
          if (hasInvalidEOF || !isVerifyTarget(node)) {
            return
          }

          const name = node.rawName
          // The member part of a namespaced component (e.g. `.Input`) must
          // match the object key, so only the part before it is checked.
          const componentName = getComponentName(name)
          if (getChecker(caseType)(componentName)) {
            return
          }

          // Vue treats tags inside v-pre as literal elements.
          for (
            let element: VElement | VDocumentFragment = node;
            element.type === 'VElement';
            element = element.parent
          ) {
            if (utils.hasDirective(element, 'pre')) return
          }

          const startTag = node.startTag
          const open = tokens.getFirstToken(startTag)
          const casingName =
            getExactConverter(caseType)(componentName) +
            name.slice(componentName.length)
          context.report({
            node: open,
            loc: open.loc,
            messageId: 'incorrectCase',
            data: {
              name,
              caseType
            },
            *fix(fixer) {
              // Changing case can turn a component into a native tag or lose its setup binding.
              if (
                isNativeTag(casingName) ||
                resolveName(name) !== resolveName(casingName) ||
                (name !== componentName &&
                  resolveName(componentName) !==
                    resolveName(getComponentName(casingName)))
              ) {
                return
              }
              yield fixer.replaceText(open, `<${casingName}`)
              const endTag = node.endTag
              if (!endTag) {
                return
              }
              const endTagOpen = tokens.getFirstToken(endTag)
              yield fixer.replaceText(endTagOpen, `</${casingName}`)
            }
          })
        }
      },
      utils.compositingVisitors(
        {
          Program(node) {
            hasInvalidEOF = utils.hasInvalidEOF(node)
          }
        },
        utils.defineScriptSetupVisitor(context, {
          onDefinePropsEnter(_node, props) {
            for (const prop of props) {
              if (prop.propName) propNames.add(prop.propName)
            }
          },
          onDefineModelEnter(_node, model) {
            propNames.add(model.name.modelName)
          }
        }),
        utils.executeOnVue(context, (obj) => {
          for (const n of utils.getRegisteredComponents(obj)) {
            registeredComponents.add(n.name)
          }
        })
      )
    )
  }
}
