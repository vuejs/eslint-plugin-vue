/**
 * @author Ivan Demchuk <https://github.com/Demivan>
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/require-typed-ref'
import tsEslintParser from '@typescript-eslint/parser'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: tsEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

// Note: Need to specify filename for each test,
// as only TypeScript files are being checked
tester.run('require-typed-ref', rule, {
  valid: [
    {
      filename: 'test.tsx',
      code: `
        import { ref } from 'vue'
        const count = ref<number>()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { shallowRef } from 'vue'
        const count = shallowRef(0)
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref<number>()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref<number>(0)
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const counter: Ref<number | undefined> = ref()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref(0)
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount() {
          return {
            count: ref<number>()
          }
        }
      `
    },
    {
      filename: 'test.ts',
      code: `
      import { ref, defineComponent } from 'vue'
      defineComponent({
        setup() {
          const count = ref<number>()
          return { count }
        }
      })
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script setup>
          import { ref } from 'vue'
          const count = ref()
        </script>
      `,
      languageOptions: { parser: vueEslintParser }
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          import { ref } from 'vue'
          export default {
            setup() {
              const count = ref()
            }
          }
        </script>
      `,
      languageOptions: { parser: vueEslintParser }
    },
    {
      filename: 'test.js',
      code: `
        import { ref } from 'vue'
        const count = ref()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count: Ref<number | null> = ref(null)
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref(null) as Ref<number | null>
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref() satisfies Ref<number | undefined>
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { shallowRef } from 'vue'
        const count = <Ref<number | undefined>>shallowRef()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        let count: Ref<number | undefined>
        count = ref()
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(count: Ref<number | undefined>) {
          count = ref()
        }
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(count: Ref<number | null>) {}
        useCount(ref(null))
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const useCount = (count: Ref<number | undefined>) => {}
        useCount(ref())
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(...counts: Ref<number | undefined>[]) {}
        useCount(ref(), ref())
      `
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(count: Ref<number | undefined> = ref()) {}
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          import { ref, type Ref } from 'vue'
          const count: Ref<number | null> = ref(null)
        </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: { parser: tsEslintParser }
      }
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        <script setup lang="tsx">
          import { ref } from 'vue'
          const count = ref()
        </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: { parser: tsEslintParser }
      },
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 25,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script lang="tsx">
          import { shallowRef as makeRef } from 'vue'
          const count = makeRef()
        </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: { parser: tsEslintParser }
      },
      errors: [
        {
          message:
            'Specify type parameter for `shallowRef` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 25,
          endLine: 4,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.tsx',
      code: `
        import { ref } from 'vue'
        const count = ref()
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref()
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref(null)
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        const count = ref(undefined)
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 37
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { shallowRef } from 'vue'
        const count = shallowRef()
      `,
      errors: [
        {
          message:
            'Specify type parameter for `shallowRef` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 35
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount() {
          const count = ref()
          return { count }
        }
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 25,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount() {
          return {
            count: ref()
          }
        }
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 5,
          column: 20,
          endLine: 5,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          import { ref } from 'vue'
          const count = ref()
        </script>
      `,
      languageOptions: { parser: vueEslintParser },
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 25,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script lang="ts">
          import { ref } from 'vue'
          export default {
            setup() {
              const count = ref()
            }
          }
        </script>
      `,
      languageOptions: { parser: vueEslintParser },
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 6,
          column: 29,
          endLine: 6,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref, defineComponent } from 'vue'
        defineComponent({
          setup() {
            const count = ref()
            return { count }
          }
        })
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 5,
          column: 27,
          endLine: 5,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        let count
        count = ref()
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 17,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(count) {}
        useCount(ref())
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 18,
          endLine: 4,
          endColumn: 23
        }
      ]
    },
    {
      // the type of an imported function is not available to this rule
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        import { useCount } from './use-count'
        useCount(ref())
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 18,
          endLine: 4,
          endColumn: 23
        }
      ]
    },
    {
      // the type of a member call is not available to this rule
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        composable.useCount(ref())
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 3,
          column: 29,
          endLine: 3,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
        import { ref } from 'vue'
        function useCount(count: Ref<number | undefined>) {}
        useCount(ref(), ref())
      `,
      errors: [
        {
          message:
            'Specify type parameter for `ref` function, otherwise the created variable will not be type-checked.',
          line: 4,
          column: 25,
          endLine: 4,
          endColumn: 30
        }
      ]
    }
  ]
})
