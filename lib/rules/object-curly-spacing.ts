/**
 * @author Toru Nagashima
 */
import utils from '../utils/index.ts'

/**
 * Check whether the given node is within a mustache interpolation.
 */
function isInMustache(node: ASTNode): boolean {
  let target: ASTNode | null = node
  while (target && target.type !== 'VExpressionContainer') {
    target = target.parent as ASTNode | null
  }
  return target?.parent?.type === 'VElement'
}

// eslint-disable-next-line internal/no-invalid-meta
export default utils.wrapStylisticOrCoreRule('object-curly-spacing', {
  skipDynamicArguments: true,
  preprocess(context, { wrapContextToOverrideProperties }) {
    const { sourceCode } = context
    wrapContextToOverrideProperties({
      report(descriptor: any) {
        // The space in `} }` is required in mustaches, because `}}` closes them.
        if (
          descriptor.messageId === 'unexpectedSpaceBefore' &&
          sourceCode.text[
            sourceCode.getIndexFromLoc(descriptor.loc.start) - 1
          ] === '}' &&
          isInMustache(descriptor.node)
        ) {
          return
        }
        context.report(descriptor)
      }
    })
  }
})
