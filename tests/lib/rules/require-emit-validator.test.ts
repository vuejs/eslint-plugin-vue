/**
 * @fileoverview Emit definitions should be detailed
 * @author Pig Fang
 */
import rule from '../../../lib/rules/require-emit-validator'
import { getTypeScriptFixtureTestOptions } from '../../test-utils/typescript'
import { RuleTester } from '../../eslint-compat'
import tsParser from '@typescript-eslint/parser'
import vueEslintParser from 'vue-eslint-parser'

const ruleTester = new RuleTester()
ruleTester.run('require-emit-validator', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        export default {
          ...foo,
          emits: {
            ...test(),
            foo: (payload) => typeof payload === 'object'
          }
        }
      `,
      languageOptions: { ecmaVersion: 2018, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo: (payload) => typeof payload === 'object'
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo(payload) {
              return typeof payload === 'object'
            }
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo: () => {}
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo() {}
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: externalEmits
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: []
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {}
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        export default defineComponent({
          emits: {
            foo: (payload: string | number) => true,
          }
        })
      `,
      languageOptions: {
        parser: tsParser,
        ecmaVersion: 6,
        sourceType: 'module'
      }
    },
    {
      filename: 'test.vue',
      code: `
        export default defineComponent({
          emits: {
            foo(payload: string | number) {
              return true
            },
          },
        })
      `,
      languageOptions: {
        parser: tsParser,
        ecmaVersion: 6,
        sourceType: 'module'
      }
    },
    {
      filename: 'test.vue',
      code: `
        function foo () {}
        export default {
          emits: {
            foo
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
        import { isNumber } from './mod'
        export default {
          emits: {
            foo: isNumber
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const emit = defineEmits<(e: 'foo')=>void>()
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        ecmaVersion: 6,
        sourceType: 'module',
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      code: `
      <script setup lang="ts">
      import {Emits1 as Emits} from './test01'
      const emit = defineEmits<Emits>()
      </script>`,
      ...getTypeScriptFixtureTestOptions()
    }
  ],

  invalid: [
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: ['foo', bar, \`baz\`, foo()]
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' },
      errors: [
        {
          message: 'Emit "foo" should define at least its validator function.',
          line: 3,
          column: 19,
          endLine: 3,
          endColumn: 24
        },
        {
          message: 'Emit "bar" should define at least its validator function.',
          line: 3,
          column: 26,
          endLine: 3,
          endColumn: 29
        },
        {
          message: 'Emit "baz" should define at least its validator function.',
          line: 3,
          column: 31,
          endLine: 3,
          endColumn: 36
        },
        {
          message:
            'Emit "Unknown emit" should define at least its validator function.',
          line: 3,
          column: 38,
          endLine: 3,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.js',
      code: `
        new Vue({
          emits: ['foo', bar, \`baz\`, foo()]
        })
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' },
      errors: [
        {
          message: 'Emit "foo" should define at least its validator function.',
          line: 3,
          column: 19,
          endLine: 3,
          endColumn: 24
        },
        {
          message: 'Emit "bar" should define at least its validator function.',
          line: 3,
          column: 26,
          endLine: 3,
          endColumn: 29
        },
        {
          message: 'Emit "baz" should define at least its validator function.',
          line: 3,
          column: 31,
          endLine: 3,
          endColumn: 36
        },
        {
          message:
            'Emit "Unknown emit" should define at least its validator function.',
          line: 3,
          column: 38,
          endLine: 3,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo: null
          }
        }`,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' },
      errors: [
        {
          message:
            'Emit "foo" should not skip validation, or you may define a validator function with no parameters.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 22,
          suggestions: [
            {
              desc: 'Replace with a validator function with no parameters.',
              output: `
        export default {
          emits: {
            foo: () => true
          }
        }`
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo: null,
            bar: (payload) => {}
          }
        }`,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' },
      errors: [
        {
          message:
            'Emit "foo" should not skip validation, or you may define a validator function with no parameters.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 22,
          suggestions: [
            {
              desc: 'Replace with a validator function with no parameters.',
              output: `
        export default {
          emits: {
            foo: () => true,
            bar: (payload) => {}
          }
        }`
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          emits: {
            foo: {
              type: String
            }
          }
        }
      `,
      languageOptions: { ecmaVersion: 6, sourceType: 'module' },
      errors: [
        {
          message: 'Emit "foo" should define at least its validator function.',
          line: 4,
          column: 13,
          endLine: 6,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default defineComponent({
          emits: {
            foo: {} as ((payload: string) => boolean)
          }
        });
      `,
      languageOptions: {
        parser: tsParser,
        ecmaVersion: 6,
        sourceType: 'module'
      },
      errors: [
        {
          message: 'Emit "foo" should define at least its validator function.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const emit = defineEmits(['foo'])
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        ecmaVersion: 6,
        sourceType: 'module'
      },
      errors: [
        {
          message: 'Emit "foo" should define at least its validator function.',
          line: 3,
          column: 33,
          endLine: 3,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const emit = defineEmits({foo:null})
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        ecmaVersion: 6,
        sourceType: 'module'
      },
      errors: [
        {
          message:
            'Emit "foo" should not skip validation, or you may define a validator function with no parameters.',
          line: 3,
          column: 33,
          endLine: 3,
          endColumn: 41,
          suggestions: [
            {
              desc: 'Replace with a validator function with no parameters.',
              output: `
      <script setup>
      const emit = defineEmits({foo:() => true})
      </script>
      `
            }
          ]
        }
      ]
    }
  ]
})
