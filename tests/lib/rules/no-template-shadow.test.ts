/**
 * @fileoverview Disallow variable declarations from shadowing variables declared in the outer scope.
 * @author Armano
 */
import rule from '../../../lib/rules/no-template-shadow'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const tsLanguageOptions = {
  parser: vueEslintParser,
  parserOptions: {
    parser: require.resolve('@typescript-eslint/parser')
  }
}

const ruleTester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2018,
    sourceType: 'module'
  }
})

ruleTester.run('no-template-shadow', rule, {
  valid: [
    '',
    '<template><div></div></template>',
    '<template><div v-for="i in 5"></div></template>',
    '<template><div v-for="i in 5"><div v-for="b in 5"></div></div></template>',
    '<template><div v-for="i in 5"></div><div v-for="i in 5"></div></template>',
    '<template> <ul v-for="i in 5"> <li> <span v-for="j in 10">{{i}},{{j}}</span> </li> </ul> </template>',
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5"></div>
        <div v-for="i in f"></div>
        <div v-for="i in 5"></div>
      </template>
      <script>
        export default {
          computed: {
            f () { }
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in b" />
        <div v-for="b in c" />
        <div v-for="d in f" />
      </template>
      <script>
        export default {
          ...a,
          data() {
            return {
              ...b,
              c: [1, 2, 3]
            }
          },
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in b" />
        <div v-for="b in c" />
        <div v-for="d in f" />
      </template>
      <script>
        export default {
          ...a,
          data: () => {
            return {
              ...b,
              c: [1, 2, 3]
            }
          },
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in b" />
        <div v-for="b in c" />
        <div v-for="d in f" />
      </template>
      <script>
        export default {
          ...a,
          data: () => ({
            ...b,
            c: [1, 2, 3]
          }),
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script>
        export default {
          setup() {
            return {
              k: 42
            }
          }
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script setup>
      let k = 42
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script setup>
      defineProps({k:Number})
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="i in 5">
          </div>
        </div>
      </template>
      <script setup>
      defineProps({i:Number})
      </script>
      `,
      options: [{ allow: ['i'] }]
    },
    {
      filename: 'test.vue',
      code: `<script setup></script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: { globals: { row: 'readonly' } }
    },
    // type-only: type alias
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
type row = number
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions
    },
    // type-only: interface
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
interface row { a: string }
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions
    },
    // type-only: import type
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
import type { row } from './x'
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions
    },
    // type-only: inline type specifier
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
import { type row } from './x'
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions
    },
    // slot scope
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
type row = number
</script>
<template><Comp v-slot="{ row }">{{ row }}</Comp></template>`,
      languageOptions: tsLanguageOptions
    }
  ],

  invalid: [
    {
      filename: 'test.vue',
      code: '<template><div v-for="i in 5"><div v-for="i in 5"></div></div></template>',
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 1,
          column: 43,
          endLine: 1,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5"></div>
      </template>
      <script>
        export default {
          data: {
            i: 7
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5"></div>
        <div v-for="i in 5"></div>
      </template>
      <script>
        export default {
          data: {
            i: 7
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 22
        },
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5">
          <div v-for="i in 5"></div>
        </div>
      </template>
      <script>
        export default {
          data: {
            i: 7
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 22
        },
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5"></div>
      </template>
      <script>
        export default {
          asyncData() {
            return {
              i: 27,
            }
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <my-widget v-slot="{ foo }" />
      </template>
      <script>
        export default {
          inject: ['foo']
        }
      </script>`,
      errors: [
        {
          message: "Variable 'foo' is already declared in the upper scope.",
          line: 2,
          column: 30,
          endLine: 2,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="bar in 5"></div>
      </template>
      <script>
        export default {
          inject: {
            bar: { from: 'baz' }
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'bar' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in 5"></div>
        <div v-for="f in 5"></div>
      </template>
      <script>
        export default {
          computed: {
            i () { }
          },
          methods: {
            f () { }
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'i' is already declared in the upper scope.",
          line: 2,
          column: 21,
          endLine: 2,
          endColumn: 22
        },
        {
          message: "Variable 'f' is already declared in the upper scope.",
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in c" />
        <div v-for="a in c" />
        <div v-for="b in c" />
        <div v-for="d in c" />
        <div v-for="e in f" />
        <div v-for="f in c" />
      </template>
      <script>
        export default {
          ...a,
          data() {
            return {
              ...b,
              c: [1, 2, 3]
            }
          },
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'e' is already declared in the upper scope.",
          line: 6,
          column: 21,
          endLine: 6,
          endColumn: 22
        },
        {
          message: "Variable 'f' is already declared in the upper scope.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in c" />
        <div v-for="a in c" />
        <div v-for="b in c" />
        <div v-for="d in c" />
        <div v-for="e in f" />
        <div v-for="f in c" />
      </template>
      <script>
        export default {
          ...a,
          data: () => {
            return {
              ...b,
              c: [1, 2, 3]
            }
          },
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'e' is already declared in the upper scope.",
          line: 6,
          column: 21,
          endLine: 6,
          endColumn: 22
        },
        {
          message: "Variable 'f' is already declared in the upper scope.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div v-for="i in c" />
        <div v-for="a in c" />
        <div v-for="b in c" />
        <div v-for="d in c" />
        <div v-for="e in f" />
        <div v-for="f in c" />
      </template>
      <script>
        export default {
          ...a,
          data: () => ({
              ...b,
              c: [1, 2, 3]
          }),
          computed: {
            ...d,
            e,
            ['f']: [1, 2],
          }
        }
      </script>`,
      errors: [
        {
          message: "Variable 'e' is already declared in the upper scope.",
          line: 6,
          column: 21,
          endLine: 6,
          endColumn: 22
        },
        {
          message: "Variable 'f' is already declared in the upper scope.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script>
        export default {
          setup() {
            return {
              j: 42
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message: "Variable 'j' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script setup>
      let j = 42
      </script>
      `,
      errors: [
        {
          message: "Variable 'j' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div v-for="i in 5">
          <div v-for="j in 5">
          </div>
        </div>
      </template>
      <script setup>
      defineProps({j:Number})
      </script>
      `,
      errors: [
        {
          message: "Variable 'j' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    // enum
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
enum row { A }
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions,
      errors: [
        {
          message: "Variable 'row' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 26
        }
      ]
    },
    // const
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
const row = 1
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions,
      errors: [
        {
          message: "Variable 'row' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 26
        }
      ]
    },
    // interface merged with const
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
interface row { a: string }
const row = 1
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions,
      errors: [
        {
          message: "Variable 'row' is already declared in the upper scope.",
          line: 5,
          column: 23,
          endLine: 5,
          endColumn: 26
        }
      ]
    },
    // mixed type and value specifiers
    {
      filename: 'test.vue',
      code: `<script setup lang="ts">
import { type other, row } from './x'
</script>
<template><div v-for="row in 3">{{ row }}</div></template>`,
      languageOptions: tsLanguageOptions,
      errors: [
        {
          message: "Variable 'row' is already declared in the upper scope.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 26
        }
      ]
    }
  ]
})
