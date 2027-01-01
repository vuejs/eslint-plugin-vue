/**
 * @author Wayne Zhang
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/define-props-destructuring'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2015,
    sourceType: 'module'
  }
})

tester.run('define-props-destructuring', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const props = defineProps()
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const { foo = 'default' } = defineProps(['foo'])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const { foo = 'default' } = defineProps<{ foo?: string }>()
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import type { Props } from './type'
      const { foo } = defineProps<Props>()
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import { propsObj } from './type'
      const { foo } = defineProps(propsObj)
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const props = defineProps(['foo'])
      </script>
      `,
      options: [{ destructure: 'never' }]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const props = withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      options: [{ destructure: 'never' }]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const props = defineProps<{ foo?: string }>()
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import type { Props } from './type'
      const props = defineProps<Props>()
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import { propsObj } from './type'
      const props = defineProps(propsObj)
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps(['foo'])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      defineProps<{ foo?: string }>()
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const props = defineProps(['foo'])
      </script>
      `,
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const props = withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 34,
          endLine: 3,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const { foo } = withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      errors: [
        {
          message: 'Avoid using `withDefaults` with destructuring.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 35
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const props = withDefaults(defineProps<{ foo?: string }>(), { foo: 'default' })
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 34,
          endLine: 3,
          endColumn: 65
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const { foo } = withDefaults(defineProps<{ foo?: string }>(), { foo: 'default' })
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Avoid using `withDefaults` with destructuring.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 35
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import type { Props } from './type'
      const props = defineProps<Props>()
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import { propsObj } from './type'
      const props = defineProps(propsObj)
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 42
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const { foo } = defineProps(['foo'])
      </script>
      `,
      options: [{ destructure: 'never' }],
      errors: [
        {
          message: 'Avoid destructuring from `defineProps`.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const { foo } = withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      options: [{ destructure: 'never' }],
      errors: [
        {
          message: 'Avoid destructuring from `defineProps`.',
          line: 3,
          column: 36,
          endLine: 3,
          endColumn: 56
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const { foo } = defineProps<{ foo?: string }>()
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Avoid destructuring from `defineProps`.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import type { Props } from './type'
      const { foo } = defineProps<Props>()
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Avoid destructuring from `defineProps`.',
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import { propsObj } from './type'
      const { foo } = defineProps(propsObj)
      </script>
      `,
      options: [{ destructure: 'never' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Avoid destructuring from `defineProps`.',
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      errors: [
        {
          message: 'Avoid using `withDefaults` with destructuring.',
          line: 3,
          column: 7,
          endLine: 3,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      withDefaults(defineProps<{ foo?: string }>(), { foo: 'default' })
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Avoid using `withDefaults` with destructuring.',
          line: 3,
          column: 7,
          endLine: 3,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      withDefaults(defineProps(['foo']), { foo: 'default' })
      </script>
      `,
      options: [{ destructure: 'always' }],
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      withDefaults(defineProps<{ foo?: string }>(), { foo: 'default' })
      </script>
      `,
      options: [{ destructure: 'always' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 51
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      defineProps(['foo'])
      </script>
      `,
      options: [{ destructure: 'always' }],
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 7,
          endLine: 3,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      defineProps<{ foo?: string }>()
      </script>
      `,
      options: [{ destructure: 'always' }],
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: 'Prefer destructuring from `defineProps` directly.',
          line: 3,
          column: 7,
          endLine: 3,
          endColumn: 38
        }
      ]
    }
  ]
})
