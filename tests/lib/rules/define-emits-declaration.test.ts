/**
 * @author Amorites
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/define-emits-declaration'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('define-emits-declaration', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        <script setup>
          const emit = defineEmits(['change', 'update'])
        </script>
       `
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          (e: 'change', id: number): void
          (e: 'update', value: string): void
        }>()
        </script>
       `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          (e: 'change', id: number): void
          (e: 'update', value: string): void
        }>()
        </script>
       `,
      options: ['type-based'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
       <script setup lang="ts">
       const emit = defineEmits(['change', 'update'])
       </script>
       `,
      options: ['runtime']
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          change: [id: number]
          update: [value: string]
        }>()
        </script>
       `,
      options: ['type-based'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          change: [id: number]
          update: [value: string]
        }>()
        </script>
       `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      // ignore code without defineEmits
      code: `
        <script setup lang="ts">
        const props = defineProps({
          kind: { type: String },
        })
        </script>
       `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
         <script lang="ts">
         import { PropType } from 'vue'

         export default {
           props: {
             kind: { type: String as PropType<'primary' | 'secondary'> },
           },
           emits: ['check']
         }
         </script>
       `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
       <script setup lang="ts">
       const emit = defineEmits(['change', 'update'])
       </script>
       `,
      errors: [
        {
          message: 'Use type based declaration instead of runtime declaration.',
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
       <script setup lang="ts">
       const emit = defineEmits(['change', 'update'])
       </script>
       `,
      options: ['type-based'],
      errors: [
        {
          message: 'Use type based declaration instead of runtime declaration.',
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
       <script setup lang="ts">
       const emit = defineEmits(['change', 'update'])
       </script>
       `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Use type based declaration instead of runtime declaration.',
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          (e: 'change', id: number): void
          (e: 'update', value: string): void
        }>()
        </script>
       `,
      options: ['runtime'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Use runtime declaration instead of type based declaration.',
          line: 3,
          column: 22,
          endLine: 6,
          endColumn: 13
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          (e: 'change', id: number): void
          (e: 'update', value: string): void
        }>()
        </script>
       `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Use new type literal declaration instead of the old call signature declaration.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 42
        },
        {
          message:
            'Use new type literal declaration instead of the old call signature declaration.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<{
          'change': [id: number]
          (e: 'update', value: string): void
        }>()
        </script>
       `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Use new type literal declaration instead of the old call signature declaration.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const emit = defineEmits<(e: 'change', id: number) => void>()
        </script>
        `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Use new type literal declaration instead of the old call signature declaration.',
          line: 3,
          column: 34,
          endLine: 3,
          endColumn: 67
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="tsx">
        const emit = defineEmits(['change', 'update'])
        </script>
        `,
      errors: [
        {
          message: 'Use type based declaration instead of runtime declaration.',
          line: 3,
          column: 22,
          endLine: 3,
          endColumn: 55
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="tsx">
        const emit = defineEmits<(e: 'change', id: number) => void>()
        </script>
        `,
      options: ['type-literal'],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Use new type literal declaration instead of the old call signature declaration.',
          line: 3,
          column: 34,
          endLine: 3,
          endColumn: 67
        }
      ]
    }
  ]
})
