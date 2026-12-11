/**
 * @author Pig Fang
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/component-options-name-casing'

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('component-options-name-casing', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        export default {
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          ...components
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar: fooBar
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar
          }
        }
      `,
      options: ['PascalCase']
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar
          }
        }
      `,
      options: ['camelCase']
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `,
      options: ['camelCase']
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            'foo-bar': fooBar
          }
        }
      `,
      options: ['kebab-case']
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            'foo-bar': FooBar
          }
        }
      `,
      options: ['kebab-case']
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar
          }
        }
      `,
      output: `
        export default {
          components: {
            FooBar: fooBar
          }
        }
      `,
      errors: [
        {
          message: 'Component name "fooBar" is not PascalCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `,
      output: `
        export default {
          components: {
            FooBar: FooBar
          }
        }
      `,
      errors: [
        {
          message: 'Component name "fooBar" is not PascalCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            [\`baz-qux\`]: BazQux
          }
        }
      `,
      output: `
        export default {
          components: {
            BazQux: BazQux
          }
        }
      `,
      errors: [
        {
          message: 'Component name "baz-qux" is not PascalCase.',
          line: 4,
          column: 14,
          endLine: 4,
          endColumn: 23
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar
          }
        }
      `,
      output: `
        export default {
          components: {
            FooBar: fooBar
          }
        }
      `,
      options: ['PascalCase'],
      errors: [
        {
          message: 'Component name "fooBar" is not PascalCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `,
      output: `
        export default {
          components: {
            FooBar: FooBar
          }
        }
      `,
      options: ['PascalCase'],
      errors: [
        {
          message: 'Component name "fooBar" is not PascalCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            'foo-bar': FooBar
          }
        }
      `,
      output: `
        export default {
          components: {
            FooBar: FooBar
          }
        }
      `,
      options: ['PascalCase'],
      errors: [
        {
          message: 'Component name "foo-bar" is not PascalCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar
          }
        }
      `,
      output: null,
      options: ['camelCase'],
      errors: [
        {
          message: 'Component name "FooBar" is not camelCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'camelCase' },
              output: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar: fooBar
          }
        }
      `,
      output: null,
      options: ['camelCase'],
      errors: [
        {
          message: 'Component name "FooBar" is not camelCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'camelCase' },
              output: `
        export default {
          components: {
            fooBar: fooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            'foo-bar': fooBar
          }
        }
      `,
      output: null,
      options: ['camelCase'],
      errors: [
        {
          message: 'Component name "foo-bar" is not camelCase.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 22,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'camelCase' },
              output: `
        export default {
          components: {
            fooBar: fooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar
          }
        }
      `,
      output: null,
      options: ['kebab-case'],
      errors: [
        {
          message: 'Component name "FooBar" is not kebab-case.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            'foo-bar': FooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar: fooBar
          }
        }
      `,
      output: null,
      options: ['kebab-case'],
      errors: [
        {
          message: 'Component name "FooBar" is not kebab-case.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            'foo-bar': fooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar
          }
        }
      `,
      output: null,
      options: ['kebab-case'],
      errors: [
        {
          message: 'Component name "fooBar" is not kebab-case.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            'foo-bar': fooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `,
      output: null,
      options: ['kebab-case'],
      errors: [
        {
          message: 'Component name "fooBar" is not kebab-case.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            'foo-bar': FooBar
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            FooBar,
            [\`BazQux\`]: BazQux,
            'my-component': MyComponent
          }
        }
      `,
      output: null,
      options: ['kebab-case'],
      errors: [
        {
          message: 'Component name "FooBar" is not kebab-case.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 19,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            'foo-bar': FooBar,
            [\`BazQux\`]: BazQux,
            'my-component': MyComponent
          }
        }
      `
            }
          ]
        },
        {
          message: 'Component name "BazQux" is not kebab-case.',
          line: 5,
          column: 14,
          endLine: 5,
          endColumn: 22,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'kebab-case' },
              output: `
        export default {
          components: {
            FooBar,
            'baz-qux': BazQux,
            'my-component': MyComponent
          }
        }
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          components: {
            [\`FooBar\`]: FooBar
          }
        }
      `,
      output: null,
      options: ['camelCase'],
      errors: [
        {
          message: 'Component name "FooBar" is not camelCase.',
          line: 4,
          column: 14,
          endLine: 4,
          endColumn: 22,
          suggestions: [
            {
              messageId: 'possibleRenaming',
              data: { caseType: 'camelCase' },
              output: `
        export default {
          components: {
            fooBar: FooBar
          }
        }
      `
            }
          ]
        }
      ]
    }
  ]
})
