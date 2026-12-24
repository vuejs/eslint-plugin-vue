/**
 * @author Mussin Benarbia
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/require-explicit-slots'
import { getTypeScriptFixtureTestOptions } from '../../test-utils/typescript'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module',
    parserOptions: {
      parser: require.resolve('@typescript-eslint/parser')
    }
  }
})

tester.run('require-explicit-slots', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <template><slot /></template>
      <script setup lang="tsx">
      defineSlots<{ default(): any }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template><slot /></template>
      <script setup lang="jsx">
      const label = 'foo'
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        foo(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        foo(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        foo(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        foo: (props: { msg: string }) => any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        foo: (props: { msg: string }) => any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        foo: (props: { msg: string }) => any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo-bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        'foo-bar'(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo-bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        'foo-bar'(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo-bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        'foo-bar'(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script lang="ts">
      import { SlotsType } from 'vue'

      defineComponent({
        slots: Object as SlotsType<{
          default: { msg: string }
        }>,
      })
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot></slot>
        </div>
      </template>
      <script lang="ts">
      import { SlotsType } from 'vue'

      defineComponent({
        slots: Object as SlotsType<{
          default: { msg: string }
        }>,
      })
      </script>`
    },
    {
      code: `
      <template>
        <div>
          <slot></slot>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      import type {Slots1 as Slots} from './test01'
      defineSlots<Slots>()
      </script>`,
      ...getTypeScriptFixtureTestOptions()
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script lang="ts">
      import { SlotsType } from 'vue'

      defineComponent({
        slots: Object as SlotsType<{
          foo(props: { msg: string }): any
        }>,
      })
      </script>`
    },
    // does not report any error if the script is not TS
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup>
      </script>`,
      languageOptions: {
        parserOptions: {
          parser: null
        }
      }
    },
    // attribute binding
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
          <slot :name="\`bar\`"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        foo(props: { msg: string }): any
        bar(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
          <slot :name="\`bar\`"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        foo(props: { msg: string }): any
        bar(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
          <slot :name="\`bar\`"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        foo(props: { msg: string }): any
        bar(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default(props: { msg: string }): any
      }>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`
    },
    // interface inheritance
    {
      code: `
      <template>
        <div>
          <slot></slot>
          <slot name="foo"></slot>
          <slot name="bar"></slot>
          <slot name="baz"></slot>
        </div>
      </template>
      <script setup lang="ts">
      import type {Slots1 as BaseSlots} from './test01'

      interface LocalBaseSlots extends BaseSlots {
        bar(props: { msg: string }): any
      }

      interface Slots extends LocalBaseSlots {
        baz(props: { msg: string }): any
      }

      defineSlots<Slots>()
      </script>`,
      ...getTypeScriptFixtureTestOptions()
    },
    // overriding a slot of an extended interface
    {
      code: `
      <template>
        <div>
          <slot></slot>
          <slot name="foo"></slot>
        </div>
      </template>
      <script setup lang="ts">
      import type {Slots1 as BaseSlots} from './test01'

      interface Slots extends BaseSlots {
        foo(props: { msg: string, count: number }): any
      }

      defineSlots<Slots>()
      </script>`,
      ...getTypeScriptFixtureTestOptions()
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <template><slot name="foo" /></template>
      <script setup lang="tsx">
      defineSlots<{ default(): any }>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 2,
          column: 17,
          endLine: 2,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template><slot name="foo" /></template>
      <script lang="tsx">
      export default {}
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 2,
          column: 17,
          endLine: 2,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script setup lang="ts">
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot></slot>
        </div>
      </template>
      <script setup lang="ts">
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default(props: { msg: string }): any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default: (props: { msg: string }) => any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default: (props: { msg: string }) => any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default: (props: { msg: string }) => any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        'foo-bar'(props: { msg: string }): any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name />
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        'foo-bar'(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name />
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        'foo-bar'(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script lang="ts">
      import { SlotsType } from 'vue'

      defineComponent({
        slots: Object as SlotsType<{
          default: { msg: string }
        }>,
      })
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      code: `
      <template>
        <div>
          <slot name="foo"></slot>
          <slot name="bar"></slot>
        </div>
      </template>
      <script setup lang="ts">
      import type {Slots1 as Slots} from './test01'
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 35
        }
      ],
      ...getTypeScriptFixtureTestOptions()
    },
    {
      // ignore attribute binding except string literal
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        default(props: { msg: string }): any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      // ignore attribute binding except string literal
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      // ignore attribute binding except string literal
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot :name="'foo'"></slot>
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        default(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        foo(props: { msg: string }): any
        foo(props: { msg: string }): any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 10,
          column: 9,
          endLine: 10,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      interface Slots {
        foo(props: { msg: string }): any
        foo(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 10,
          column: 9,
          endLine: 10,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      type Slots = {
        foo(props: { msg: string }): any
        foo(props: { msg: string }): any
      }
      defineSlots<Slots>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 10,
          column: 9,
          endLine: 10,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      defineSlots<{
        foo(props: { msg: string }): any
      }>()
      defineSlots<{
        default(props: { msg: string }): any,
        foo(props: { msg: string }): any
      }>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 13,
          column: 9,
          endLine: 13,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      interface SlotsA {
        foo(props: { msg: string }): any
      }
      defineSlots<SlotsA>()
      interface SlotsB {
        default(props: { msg: string }): any,
        foo(props: { msg: string }): any
      }
      defineSlots<SlotsB>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 14,
          column: 9,
          endLine: 14,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot name="foo" />
        </div>
      </template>
      <script setup lang="ts">
      type SlotsA = {
        foo(props: { msg: string }): any
      }
      defineSlots<SlotsA>()
      type SlotsB = {
        default(props: { msg: string }): any,
        foo(props: { msg: string }): any
      }
      defineSlots<SlotsB>()
      </script>`,
      errors: [
        {
          message: 'Slot foo is already defined.',
          line: 14,
          column: 9,
          endLine: 14,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <slot />
        </div>
      </template>
      <script lang="ts">
      export default {
        slots: {} as any
      }
      </script>`,
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 19
        }
      ]
    },
    // extending imported interface
    {
      code: `
      <template>
        <div>
          <slot name="foo" />
          <slot name="qux" />
        </div>
      </template>
      <script setup lang="ts">
      import type {Slots1 as BaseSlots} from './test01'

      interface Slots extends BaseSlots {
        bar(props: { msg: string }): any
      }

      defineSlots<Slots>()
      </script>`,
      ...getTypeScriptFixtureTestOptions(),
      errors: [
        {
          message: 'Slots must be explicitly defined.',
          column: 11,
          endColumn: 30,
          endLine: 5,
          line: 5
        }
      ]
    }
  ]
})
