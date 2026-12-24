/**
 * @fileoverview Disallow unused properties, data and computed properties.
 * @author Learning Equality
 */
import type { ComponentProp, GroupName, VueObjectData } from '../utils/index.ts'
import type { IPropertyReferences } from '../utils/property-references.js'
import utils from '../utils/index.ts'
import eslintUtils from '@eslint-community/eslint-utils'
import { isJSDocComment } from '../utils/comments.ts'
import { getStyleVariablesContext } from '../utils/style-variables/index.ts'
import {
  definePropertyReferenceExtractor,
  mergePropertyReferences
} from '../utils/property-references.ts'

interface ComponentObjectPropertyData {
  name: string
  groupName: GroupName
  type: 'object'
  node: ASTNode
  property: Property
}
interface ComponentNonObjectPropertyData {
  name: string
  groupName: GroupName
  type: 'array' | 'type' | 'infer-type' | 'model'
  node: ASTNode
}
type ComponentPropertyData =
  ComponentNonObjectPropertyData | ComponentObjectPropertyData

interface TemplatePropertiesContainer {
  propertyReferences: IPropertyReferences[]
  refNames: Set<string>
}
interface VueComponentPropertiesContainer {
  properties: ComponentPropertyData[]
  propertyReferences: IPropertyReferences[]
  propertyReferencesForProps: IPropertyReferences[]
}

const GROUP_PROPERTY = 'props'
const GROUP_DATA = 'data'
const GROUP_ASYNC_DATA = 'asyncData'
const GROUP_COMPUTED_PROPERTY = 'computed'
const GROUP_METHODS = 'methods'
const GROUP_SETUP = 'setup'
const GROUP_WATCHER = 'watch'
const GROUP_EXPOSE = 'expose'
const GROUP_INJECT = 'inject'

const UNREFERENCED_UNKNOWN_MEMBER = 'unknownMemberAsUnreferenced'
const UNREFERENCED_RETURN = 'returnAsUnreferenced'

const PROPERTY_LABEL = {
  props: 'property',
  data: 'data',
  asyncData: 'async data',
  computed: 'computed property',
  methods: 'method',
  setup: 'property returned from `setup()`',
  inject: 'inject',

  // not use
  watch: 'watch',
  provide: 'provide',
  expose: 'expose'
}

/**
 * Check whether the given prop is explicitly typed as `never`.
 * Such props are declared to forbid their usage, so they are never
 * referenced by design and reporting them as unused is noise.
 */
function isNeverTypeProp(prop: ComponentProp): boolean {
  return (
    prop.type === 'type' &&
    prop.node.type === 'TSPropertySignature' &&
    prop.node.typeAnnotation?.typeAnnotation.type === 'TSNeverKeyword'
  )
}

function findExpression(context: RuleContext, id: Identifier): Expression {
  const variable = utils.findVariableByIdentifier(context, id)
  if (!variable) {
    return id
  }
  if (variable.defs.length === 1) {
    const def = variable.defs[0]
    if (
      def.type === 'Variable' &&
      def.parent.kind === 'const' &&
      def.node.init
    ) {
      return def.node.init.type === 'Identifier'
        ? findExpression(context, def.node.init)
        : def.node.init
    }
  }
  return id
}

/**
 * Check if the given component property is marked as `@public` in JSDoc comments.
 */
function isPublicMember(
  property: ComponentPropertyData,
  sourceCode: SourceCode
) {
  // Props do not support @public.
  return (
    property.type === 'object' &&
    property.groupName !== 'props' &&
    isPublicProperty(property.property, sourceCode)
  )
}

/**
 * Check if the given property node is marked as `@public` in JSDoc comments.
 */
function isPublicProperty(node: Property, sourceCode: SourceCode) {
  const jsdoc = getJSDocFromProperty(node, sourceCode)
  return jsdoc !== null && /(?:^|\s|\*)@public\b/u.test(jsdoc.value)
}

/**
 * Get the JSDoc comment for a given property node.
 */
function getJSDocFromProperty(node: Property, sourceCode: SourceCode) {
  const jsdoc = findJSDocComment(node, sourceCode)
  if (jsdoc) {
    return jsdoc
  }
  return node.value.type === 'FunctionExpression' ||
    node.value.type === 'ArrowFunctionExpression'
    ? findJSDocComment(node.value, sourceCode)
    : null
}

/**
 * Finds a JSDoc comment for the given node.
 */
function findJSDocComment(
  node: ASTNode,
  sourceCode: SourceCode
): Comment | null {
  let currentNode: ASTNode | Token = node
  let tokenBefore = null

  while (currentNode) {
    tokenBefore = sourceCode.getTokenBefore(currentNode, {
      includeComments: true
    })
    if (!tokenBefore || !eslintUtils.isCommentToken(tokenBefore)) {
      return null
    }
    if (tokenBefore.type === 'Line') {
      currentNode = tokenBefore
      continue
    }
    break
  }

  return tokenBefore && isJSDocComment(tokenBefore) ? tokenBefore : null
}

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'disallow unused properties',
      categories: undefined,
      url: 'https://eslint.vuejs.org/rules/no-unused-properties.html'
    },
    fixable: null,
    schema: [
      {
        type: 'object',
        properties: {
          groups: {
            type: 'array',
            items: {
              enum: [
                GROUP_PROPERTY,
                GROUP_DATA,
                GROUP_ASYNC_DATA,
                GROUP_COMPUTED_PROPERTY,
                GROUP_METHODS,
                GROUP_SETUP,
                GROUP_INJECT
              ]
            },
            uniqueItems: true
          },
          deepData: { type: 'boolean' },
          ignorePublicMembers: { type: 'boolean' },
          unreferencedOptions: {
            type: 'array',
            items: {
              enum: [UNREFERENCED_UNKNOWN_MEMBER, UNREFERENCED_RETURN]
            },
            uniqueItems: true
          }
        },
        additionalProperties: false
      }
    ],
    messages: {
      unused: "'{{name}}' of {{group}} found, but never used."
    }
  },
  create(context: RuleContext) {
    const options = context.options[0] || {}
    const groups = new Set<GroupName>(options.groups || [GROUP_PROPERTY])
    const shouldCheckDeepData = Boolean(options.deepData)
    const shouldIgnorePublicMembers = Boolean(options.ignorePublicMembers)
    const unreferencedOptions = new Set(options.unreferencedOptions || [])
    let propsReferencePattern: null | Pattern = null

    const propertyReferenceExtractor = definePropertyReferenceExtractor(
      context,
      {
        unknownMemberAsUnreferenced: unreferencedOptions.has(
          UNREFERENCED_UNKNOWN_MEMBER
        ),
        returnAsUnreferenced: unreferencedOptions.has(UNREFERENCED_RETURN)
      }
    )

    const templatePropertiesContainer: TemplatePropertiesContainer = {
      propertyReferences: [],
      refNames: new Set()
    }
    const vueComponentPropertiesContainerMap = new Map<
      ASTNode,
      VueComponentPropertiesContainer
    >()

    function getVueComponentPropertiesContainer(
      node: ASTNode
    ): VueComponentPropertiesContainer {
      let container = vueComponentPropertiesContainerMap.get(node)
      if (!container) {
        container = {
          properties: [],
          propertyReferences: [],
          propertyReferencesForProps: []
        }
        vueComponentPropertiesContainerMap.set(node, container)
      }
      return container
    }

    function verifyDataOptionDeepProperties(
      segments: string[],
      propertyValue: Expression,
      propertyReferences: IPropertyReferences
    ) {
      let targetExpr = propertyValue
      if (targetExpr.type === 'Identifier') {
        targetExpr = findExpression(context, targetExpr)
      }
      if (targetExpr.type === 'ObjectExpression') {
        for (const prop of targetExpr.properties) {
          if (prop.type !== 'Property') {
            continue
          }
          const name = utils.getStaticPropertyName(prop)
          if (name == null) {
            continue
          }
          if (
            !propertyReferences.hasProperty(name, { unknownCallAsAny: true })
          ) {
            // report
            context.report({
              node: prop.key,
              messageId: 'unused',
              data: {
                group: PROPERTY_LABEL.data,
                name: [...segments, name].join('.')
              }
            })
            continue
          }
          // next
          verifyDataOptionDeepProperties(
            [...segments, name],
            prop.value,
            propertyReferences.getNest(name)
          )
        }
      }
    }

    /**
     * Report the given property if it is unused.
     */
    function verifyPropertyUsage(
      property: ComponentPropertyData,
      propertyReferences: IPropertyReferences,
      propertyReferencesForProps: IPropertyReferences
    ) {
      if (
        (property.groupName === 'props' &&
          (propertyReferencesForProps.hasProperty(property.name, {
            externalCallAsAny: true
          }) ||
            propertyReferences.hasProperty('$props'))) ||
        (property.groupName === 'setup' &&
          templatePropertiesContainer.refNames.has(property.name)) ||
        (shouldIgnorePublicMembers &&
          isPublicMember(property, context.sourceCode))
      ) {
        return
      }

      if (propertyReferences.hasProperty(property.name)) {
        // used
        if (
          shouldCheckDeepData &&
          (property.groupName === 'data' ||
            property.groupName === 'asyncData') &&
          property.type === 'object'
        ) {
          // Check the deep properties of the data option.
          verifyDataOptionDeepProperties(
            [property.name],
            property.property.value,
            propertyReferences.getNest(property.name)
          )
        }
        return
      }

      context.report({
        node: property.node,
        messageId: 'unused',
        data: {
          group: PROPERTY_LABEL[property.groupName],
          name: property.name
        }
      })
    }

    /**
     * Report all unused properties.
     */
    function reportUnusedProperties() {
      for (const container of vueComponentPropertiesContainerMap.values()) {
        const propertyReferences = mergePropertyReferences([
          ...container.propertyReferences,
          ...templatePropertiesContainer.propertyReferences
        ])

        const propertyReferencesForProps = mergePropertyReferences(
          container.propertyReferencesForProps
        )

        for (const property of container.properties) {
          verifyPropertyUsage(
            property,
            propertyReferences,
            propertyReferencesForProps
          )
        }
      }
    }

    function getParentProperty(node: Expression): Property | null {
      if (
        !node.parent ||
        node.parent.type !== 'Property' ||
        node.parent.value !== node
      ) {
        return null
      }
      const property = node.parent
      return utils.isProperty(property) ? property : null
    }

    const scriptVisitor = utils.compositingVisitors(
      utils.defineScriptSetupVisitor(context, {
        onDefinePropsEnter(node, props) {
          if (!groups.has('props')) {
            return
          }
          const container = getVueComponentPropertiesContainer(
            context.sourceCode.ast
          )

          for (const prop of props) {
            if (!prop.propName || isNeverTypeProp(prop)) {
              continue
            }
            if (prop.type === 'object') {
              container.properties.push({
                type: prop.type,
                name: prop.propName,
                groupName: 'props',
                node: prop.key,
                property: prop.node
              })
            } else {
              container.properties.push({
                type: prop.type,
                name: prop.propName,
                groupName: 'props',
                node: prop.type === 'infer-type' ? prop.node : prop.key
              })
            }
          }
          let target = node
          if (
            target.parent &&
            target.parent.type === 'CallExpression' &&
            target.parent.arguments[0] === target &&
            target.parent.callee.type === 'Identifier' &&
            target.parent.callee.name === 'withDefaults'
          ) {
            target = target.parent
          }

          if (
            !target.parent ||
            target.parent.type !== 'VariableDeclarator' ||
            target.parent.init !== target
          ) {
            return
          }

          propsReferencePattern = target.parent.id
          const propertyReferences =
            propertyReferenceExtractor.extractFromPattern(propsReferencePattern)
          container.propertyReferencesForProps.push(propertyReferences)

          const styleVars = getStyleVariablesContext(context)
          if (!styleVars || propsReferencePattern.type !== 'Identifier') {
            return
          }
          const styleReferences =
            propertyReferenceExtractor.extractFromStyleVariablesContext(
              styleVars
            )
          container.propertyReferencesForProps.push(
            styleReferences.getNest(propsReferencePattern.name)
          )
        },
        onDefineModelEnter(node, model) {
          if (!groups.has('props')) {
            return
          }
          const container = getVueComponentPropertiesContainer(
            context.sourceCode.ast
          )
          if (
            node.parent &&
            node.parent.type === 'VariableDeclarator' &&
            node.parent.init === node
          ) {
            // If the return value of defineModel() is stored in a variable, we can mark the model prop as used if that that variable is used.
            // If that variable is unused, it will already be reported by `no-unused-var` rule.
            container.propertyReferences.push(
              propertyReferenceExtractor.extractFromName(
                model.name.modelName,
                model.name.node || node
              )
            )
            return
          }
          container.properties.push({
            type: 'model',
            name: model.name.modelName,
            groupName: 'props',
            node: model.name.node || node
          })
        }
      }),
      utils.defineVueVisitor(context, {
        CallExpression(node: CallExpression, vueData: VueObjectData) {
          if (node.callee.type !== 'Identifier') return
          let groupName: 'methods' | 'computed' | null = null
          if (/^mapMutations|mapActions$/u.test(node.callee.name)) {
            groupName = 'methods'
          } else if (
            /^mapState|mapGetters|mapWritableState$/u.test(node.callee.name)
          ) {
            groupName = 'computed'
          }

          if (!groupName || node.arguments.length === 0) return
          // On Pinia the store is always the first argument
          const arg =
            node.arguments.length === 2 ? node.arguments[1] : node.arguments[0]
          if (arg.type === 'ObjectExpression') {
            // e.g.
            // `mapMutations({ add: 'increment' })`
            // `mapState({ count: state => state.todosCount })`
            const container = getVueComponentPropertiesContainer(vueData.node)
            for (const prop of arg.properties) {
              const name =
                prop.type === 'SpreadElement'
                  ? null
                  : utils.getStaticPropertyName(prop)
              if (name) {
                container.properties.push({
                  type: 'array',
                  name,
                  groupName,
                  node: prop
                })
              }
            }
          } else if (arg.type === 'ArrayExpression') {
            // e.g. `mapMutations(['add'])`
            const container = getVueComponentPropertiesContainer(vueData.node)
            for (const element of arg.elements) {
              if (
                !element ||
                (element.type !== 'Literal' &&
                  element.type !== 'TemplateLiteral')
              ) {
                continue
              }
              const name = utils.getStringLiteralValue(element)
              if (name) {
                container.properties.push({
                  type: 'array',
                  name,
                  groupName,
                  node: element
                })
              }
            }
          }
        },

        onVueObjectEnter(node, vueNode) {
          const container = getVueComponentPropertiesContainer(vueNode.node)

          const watchersAndExposes = utils.iterateProperties(
            node,
            new Set([GROUP_WATCHER, GROUP_EXPOSE])
          )
          for (const watcherOrExpose of watchersAndExposes) {
            if (watcherOrExpose.groupName === GROUP_WATCHER) {
              const watcher = watcherOrExpose
              // Process `watch: { foo /* <- this */ () {} }`
              container.propertyReferences.push(
                propertyReferenceExtractor.extractFromPath(
                  watcher.name,
                  watcher.node
                )
              )

              // Process `watch: { x: 'foo' /* <- this */  }`
              if (watcher.type === 'object') {
                const property = watcher.property
                if (property.kind === 'init') {
                  for (const handlerValueNode of utils.iterateWatchHandlerValues(
                    property
                  )) {
                    container.propertyReferences.push(
                      propertyReferenceExtractor.extractFromNameLiteral(
                        handlerValueNode
                      )
                    )
                  }
                }
              }
            } else if (watcherOrExpose.groupName === GROUP_EXPOSE) {
              const expose = watcherOrExpose
              container.propertyReferences.push(
                propertyReferenceExtractor.extractFromName(
                  expose.name,
                  expose.node
                )
              )
            }
          }

          container.properties.push(...utils.iterateProperties(node, groups))
        },

        'ObjectExpression > Property > :function[params.length>0]'(
          node: (FunctionExpression | ArrowFunctionExpression) & {
            parent: Property
          },
          vueData: VueObjectData
        ) {
          const property = getParentProperty(node)
          if (!property) {
            return
          }
          if (property.parent === vueData.node) {
            if (utils.getStaticPropertyName(property) !== 'data') {
              return
            }
            // check { data: (vm) => vm.prop }
          } else {
            const parentProperty = getParentProperty(property.parent)
            if (!parentProperty) {
              return
            }
            if (parentProperty.parent === vueData.node) {
              if (utils.getStaticPropertyName(parentProperty) !== 'computed') {
                return
              }
              // check { computed: { foo: (vm) => vm.prop } }
            } else {
              const parentParentProperty = getParentProperty(
                parentProperty.parent
              )
              if (!parentParentProperty) {
                return
              }
              if (parentParentProperty.parent === vueData.node) {
                if (
                  utils.getStaticPropertyName(parentParentProperty) !==
                    'computed' ||
                  utils.getStaticPropertyName(property) !== 'get'
                ) {
                  return
                }
                // check { computed: { foo: { get: (vm) => vm.prop } } }
              } else {
                return
              }
            }
          }

          const propertyReferences =
            propertyReferenceExtractor.extractFromFunctionParam(node, 0)
          const container = getVueComponentPropertiesContainer(vueData.node)
          container.propertyReferences.push(propertyReferences)
        },
        onSetupFunctionEnter(node, vueData) {
          const container = getVueComponentPropertiesContainer(vueData.node)
          const propertyReferences =
            propertyReferenceExtractor.extractFromFunctionParam(node, 0)
          container.propertyReferencesForProps.push(propertyReferences)
        },
        onRenderFunctionEnter(node, vueData) {
          const container = getVueComponentPropertiesContainer(vueData.node)

          // Check for Vue 3.x render
          const propertyReferences =
            propertyReferenceExtractor.extractFromFunctionParam(node, 0)
          container.propertyReferencesForProps.push(propertyReferences)

          if (!vueData.functional) {
            return
          }

          // Check for Vue 2.x render & functional
          const propertyReferencesForV2 =
            propertyReferenceExtractor.extractFromFunctionParam(node, 1)

          container.propertyReferencesForProps.push(
            propertyReferencesForV2.getNest('props')
          )
        },
        'ThisExpression, Identifier'(
          node: ThisExpression | Identifier,
          vueData: VueObjectData
        ) {
          if (!utils.isThis(node, context)) {
            return
          }
          const container = getVueComponentPropertiesContainer(vueData.node)
          const propertyReferences =
            propertyReferenceExtractor.extractFromExpression(node, false)
          container.propertyReferences.push(propertyReferences)
        }
      }),
      {
        Program() {
          const styleVars = getStyleVariablesContext(context)
          if (styleVars) {
            templatePropertiesContainer.propertyReferences.push(
              propertyReferenceExtractor.extractFromStyleVariablesContext(
                styleVars
              )
            )
          }
        },
        'Program:exit'(node: Program) {
          if (!node.templateBody) {
            reportUnusedProperties()
          }
        }
      }
    )

    const templateVisitor = {
      VExpressionContainer(node: VExpressionContainer) {
        const property =
          propertyReferenceExtractor.extractFromVExpressionContainer(node)

        templatePropertiesContainer.propertyReferences.push(property)

        if (!propsReferencePattern) {
          return
        }

        // props.prop in template
        for (const key of property.allProperties().keys()) {
          if (
            propsReferencePattern.type === 'Identifier' &&
            propsReferencePattern.name === key
          ) {
            templatePropertiesContainer.propertyReferences.push(
              property.getNest(key)
            )
          }
        }
      },
      'VAttribute[directive=false]'(node: VAttribute) {
        if (node.key.name === 'ref' && node.value != null) {
          templatePropertiesContainer.refNames.add(node.value.value)
        }
      },
      "VElement[parent.type!='VElement']:exit"() {
        reportUnusedProperties()
      }
    }

    return utils.defineTemplateBodyVisitor(
      context,
      templateVisitor,
      scriptVisitor
    )
  }
}
