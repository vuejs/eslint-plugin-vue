/**
 * @author Pra-j
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/prefer-emits-arrow-function'
import vueEslintParser from 'vue-eslint-parser'
import tsParser from '@typescript-eslint/parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('prefer-emits-arrow-function', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo: () => true,
          bar: (payload) => typeof payload === 'string',
          baz: async () => true,
          qux: null
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: ['foo', 'bar']
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo: validateFoo,
          get bar() { return () => true }
        }
      }
      </script>
      `
    },
    {
      // Not a component
      filename: 'test.js',
      code: `
      const options = {
        emits: {
          foo() { return true }
        }
      }
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo(this: undefined): boolean { return true },
          bar: (): boolean => true,
          baz: function (this: undefined, payload: string): boolean {
            return payload.length > 0
          }
        }
      })
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: tsParser }
      }
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo() { return true },
          bar: function (payload) { return typeof payload === 'string' }
        }
      }
      </script>
      `,
      output: `
      <script>
      export default {
        emits: {
          foo: () => { return true },
          bar: (payload) => { return typeof payload === 'string' }
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 32
        },
        {
          message: 'Use an arrow function for the "bar" emits validator.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 73
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          async foo() { return true },
          'bar-baz'(a, b) { return a && b },
          [qux] () { return true },
          quux: async function() { return true }
        }
      })
      </script>
      `,
      output: `
      <script>
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo: async () => { return true },
          'bar-baz': (a, b) => { return a && b },
          [qux]: () => { return true },
          quux: async () => { return true }
        }
      })
      </script>
      `,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 38
        },
        {
          message: 'Use an arrow function for the "bar-baz" emits validator.',
          line: 7,
          column: 11,
          endLine: 7,
          endColumn: 44
        },
        {
          message: 'Use an arrow function for the "Unknown" emits validator.',
          line: 8,
          column: 11,
          endLine: 8,
          endColumn: 35
        },
        {
          message: 'Use an arrow function for the "quux" emits validator.',
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 49
        }
      ]
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('my-component', {
        emits: {
          foo() {
            return true
          }
        }
      })
      `,
      output: `
      Vue.component('my-component', {
        emits: {
          foo: () => {
            return true
          }
        }
      })
      `,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 4,
          column: 11,
          endLine: 6,
          endColumn: 12
        }
      ]
    },
    {
      // Normal `<script>` next to `<script setup>`
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo() { return true }
        }
      }
      </script>
      <script setup>
      const count = 0
      </script>
      `,
      output: `
      <script>
      export default {
        emits: {
          foo: () => { return true }
        }
      }
      </script>
      <script setup>
      const count = 0
      </script>
      `,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 32
        }
      ]
    },
    {
      // Cannot be safely converted to an arrow function
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo() { return this === undefined },
          bar() { return arguments.length > 0 },
          baz: function baz() { return true },
          *qux() { yield true },
          quux() { return () => this }
        }
      }
      </script>
      `,
      output: null,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 46,
          suggestions: []
        },
        {
          message: 'Use an arrow function for the "bar" emits validator.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 48,
          suggestions: []
        },
        {
          message: 'Use an arrow function for the "baz" emits validator.',
          line: 7,
          column: 11,
          endLine: 7,
          endColumn: 46,
          suggestions: []
        },
        {
          message: 'Use an arrow function for the "qux" emits validator.',
          line: 8,
          column: 11,
          endLine: 8,
          endColumn: 32,
          suggestions: []
        },
        {
          message: 'Use an arrow function for the "quux" emits validator.',
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 39,
          suggestions: []
        }
      ]
    },
    {
      // `this` in nested non-arrow functions does not block the autofix
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: {
          foo(items) {
            return items.every(function (item) { return this.has(item) }, set)
          }
        }
      }
      </script>
      `,
      output: `
      <script>
      export default {
        emits: {
          foo: (items) => {
            return items.every(function (item) { return this.has(item) }, set)
          }
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 7,
          endColumn: 12
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo(): boolean { return true },
          bar: function (payload: string): boolean { return payload.length > 0 }
        }
      })
      </script>
      `,
      output: null,
      languageOptions: {
        parserOptions: { parser: tsParser }
      },
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 41,
          suggestions: [
            {
              messageId: 'convertToArrowFunction',
              output: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo: (): boolean => { return true },
          bar: function (payload: string): boolean { return payload.length > 0 }
        }
      })
      </script>
      `
            },
            {
              messageId: 'addThisParameter',
              output: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo(this: undefined): boolean { return true },
          bar: function (payload: string): boolean { return payload.length > 0 }
        }
      })
      </script>
      `
            }
          ]
        },
        {
          message: 'Use an arrow function for the "bar" emits validator.',
          line: 7,
          column: 11,
          endLine: 7,
          endColumn: 81,
          suggestions: [
            {
              messageId: 'convertToArrowFunction',
              output: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo(): boolean { return true },
          bar: (payload: string): boolean => { return payload.length > 0 }
        }
      })
      </script>
      `
            },
            {
              messageId: 'addThisParameter',
              output: `
      <script lang="ts">
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo(): boolean { return true },
          bar: function (this: undefined, payload: string): boolean { return payload.length > 0 }
        }
      })
      </script>
      `
            }
          ]
        }
      ]
    },
    {
      // TypeScript is detected even without type annotations on the function
      filename: 'test.vue',
      code: `
      <script lang="ts">
      export default {
        emits: {
          foo() { return true }
        }
      }
      </script>
      `,
      output: null,
      languageOptions: {
        parserOptions: { parser: tsParser }
      },
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 32,
          suggestions: [
            {
              messageId: 'convertToArrowFunction',
              output: `
      <script lang="ts">
      export default {
        emits: {
          foo: () => { return true }
        }
      }
      </script>
      `
            },
            {
              messageId: 'addThisParameter',
              output: `
      <script lang="ts">
      export default {
        emits: {
          foo(this: undefined) { return true }
        }
      }
      </script>
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          async foo<T>(payload: T): Promise<boolean> { return payload != null },
          bar(this: void) { return true },
          baz() { return this === undefined }
        }
      })
      `,
      output: null,
      languageOptions: {
        parser: tsParser
      },
      errors: [
        {
          message: 'Use an arrow function for the "foo" emits validator.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 80,
          suggestions: [
            {
              messageId: 'convertToArrowFunction',
              output: `
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          foo: async <T>(payload: T): Promise<boolean> => { return payload != null },
          bar(this: void) { return true },
          baz() { return this === undefined }
        }
      })
      `
            },
            {
              messageId: 'addThisParameter',
              output: `
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          async foo<T>(this: undefined, payload: T): Promise<boolean> { return payload != null },
          bar(this: void) { return true },
          baz() { return this === undefined }
        }
      })
      `
            }
          ]
        },
        {
          message: 'Use an arrow function for the "bar" emits validator.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 42,
          suggestions: [
            {
              messageId: 'changeThisParameterType',
              output: `
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          async foo<T>(payload: T): Promise<boolean> { return payload != null },
          bar(this: undefined) { return true },
          baz() { return this === undefined }
        }
      })
      `
            }
          ]
        },
        {
          message: 'Use an arrow function for the "baz" emits validator.',
          line: 7,
          column: 11,
          endLine: 7,
          endColumn: 46,
          suggestions: [
            {
              messageId: 'addThisParameter',
              output: `
      import { defineComponent } from 'vue'
      export default defineComponent({
        emits: {
          async foo<T>(payload: T): Promise<boolean> { return payload != null },
          bar(this: void) { return true },
          baz(this: undefined) { return this === undefined }
        }
      })
      `
            }
          ]
        }
      ]
    }
  ]
})
