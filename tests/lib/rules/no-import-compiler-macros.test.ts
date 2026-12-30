/**
 * @author Wayne Zhang
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-import-compiler-macros'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-import-compiler-macros', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import { ref, computed } from 'vue'
      import { someFunction } from '@vue/runtime-core'
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import { defineProps } from 'some-other-package'
      </script>
      `
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import { defineProps } from 'vue'
      </script>
      `,
      output: `
      <script setup>
      
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 16,
          endLine: 3,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import {
        ref,
        defineProps
      } from 'vue'
      </script>
      `,
      output: `
      <script setup>
      import {
        ref
      } from 'vue'
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and doesn't need to be imported.",
          line: 5,
          column: 9,
          endLine: 5,
          endColumn: 20
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import { ref, defineProps } from 'vue'
      import { defineEmits, computed } from '@vue/runtime-core'
      import { defineExpose, watch, withDefaults } from '@vue/runtime-dom'
      </script>
      `,
      output: `
      <script setup>
      import { ref } from 'vue'
      import {  computed } from '@vue/runtime-core'
      import {  watch } from '@vue/runtime-dom'
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 32
        },
        {
          message:
            "'defineEmits' is a compiler macro and doesn't need to be imported.",
          line: 4,
          column: 16,
          endLine: 4,
          endColumn: 27
        },
        {
          message:
            "'defineExpose' is a compiler macro and doesn't need to be imported.",
          line: 5,
          column: 16,
          endLine: 5,
          endColumn: 28
        },
        {
          message:
            "'withDefaults' is a compiler macro and doesn't need to be imported.",
          line: 5,
          column: 37,
          endLine: 5,
          endColumn: 49
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import { defineModel, defineOptions } from 'vue'
      </script>
      `,
      output: `
      <script setup>
      import {  defineOptions } from 'vue'
      </script>
      `,
      errors: [
        {
          message:
            "'defineModel' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 16,
          endLine: 3,
          endColumn: 27
        },
        {
          message:
            "'defineOptions' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 29,
          endLine: 3,
          endColumn: 42
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      import { ref as refFoo, defineSlots as defineSlotsFoo, type computed } from '@vue/runtime-core'
      </script>
      `,
      output: `
      <script setup lang="ts">
      import { ref as refFoo,  type computed } from '@vue/runtime-core'
      </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            "'defineSlots' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 31,
          endLine: 3,
          endColumn: 60
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      // not in <script setup>
      import { defineProps } from 'vue'
      </script>
      `,
      output: `
      <script>
      // not in <script setup>
      
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and can only be used inside <script setup>.",
          line: 4,
          column: 16,
          endLine: 4,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.ts',
      code: `
      import { defineProps } from 'vue'
      `,
      output: `
      
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and can only be used inside <script setup>.",
          line: 2,
          column: 16,
          endLine: 2,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import Vue, { defineProps } from 'vue'
      </script>
      `,
      output: `
      <script setup>
      import Vue from 'vue'
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import Vue, { defineProps, } from 'vue'
      </script>
      `,
      output: `
      <script setup>
      import Vue from 'vue'
      </script>
      `,
      errors: [
        {
          message:
            "'defineProps' is a compiler macro and doesn't need to be imported.",
          line: 3,
          column: 21,
          endLine: 3,
          endColumn: 32
        }
      ]
    }
  ]
})
