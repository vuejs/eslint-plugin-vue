/**
 * @author ItMaga
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-unused-emit-declarations'
import { getTypeScriptFixtureTestOptions } from '../../test-utils/typescript'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-unused-emit-declarations', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['count', 'foo'],
          methods: {
              setCount () {
                  this.$emit('count', newCount)
              },
              setFoo () {
                  this.$emit('foo', newFoo)
              }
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
        emits: ['foo'],
        methods: {
          click () {
            const vm = this
            vm?.$emit?.('foo')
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
        <button @click="$emit('bar')">Bar</button>
      </template>
      <script>
        export default {
          emits: ['foo', 'bar'],
          methods: {
              setFoo () {
                  this.$emit('foo', newFoo)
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
        <button @click="this.$emit('bar')">Bar</button>
      </template>
      <script>
        export default {
          emits: ['bar'],
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="$emit('bar')">Bar</button>
      </template>
      <script setup>
        const emit = defineEmits(['foo', 'bar'])
        const setFoo = () => {
          emit('foo', newFoo)
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="emits('bar')">Bar</button>
      </template>
      <script setup>
        const emits = defineEmits(['bar'])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup(_, { emit }) {
            const setFoo = () => {
              emit('foo', newFoo)
            }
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
          emits: ['foo'],
          setup(_, { emit: customName }) {
            const setFoo = () => customName('foo')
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
          emits: { foo: null },
          setup(_, { emit }) {
            const setFoo = () => {
              emit('foo', newFoo)
            }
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
          setup(_, { emit }) {
            const setFoo = () => {
              emit('foo', newFoo)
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
        <button @click="$emit('bar')">Bar</button>
      </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup(_, context) {
            const setFoo = () => {
              context.emit('foo', newFoo)
            }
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
          emits: ['foo'],
          setup(_, { emit }) {
            useCustomComposable(emit)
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
          emits: ['foo'],
          setup(_, context) {
            useCustomComposable(context.emit)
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
          emits: ['foo'],
          setup(_, { emit }) {
            useCustomComposable([emit])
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
          emits: ['foo'],
          setup(_, context) {
            useCustomComposable([context.emit])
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
          emits: ['foo'],
          setup(_, context) {
            useCustomComposable({ emit: context.emit })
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
          emits: [...foo],
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        const emits = ['foo'];
        export default {
          emits: [...emits],
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        const emits = ['foo'];
        export default {
          emits: emits,
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup(_, { emit }) {
            useCustomComposable({ emit: emit })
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
          emits: ['foo', 'bar'],
          setup(_, { emit }) {
            const emitBar = () => {
              emit('bar', newBar)
            }
          },
          methods: {
            setFoo() {
              this.$emit('foo', newFoo)
            }
          }
        }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
        defineEmits(...foo)
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
        const emits = ['foo'];
        defineEmits([...emits])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const emit = defineEmits<{
        (e: 'foo'): void
      }>()
      const change = () => emit('foo');
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      code: `
      <script setup lang="ts">
      const emit = defineEmits<{
        foo: [string, number]
      }>()
      const change = () => emit('foo');
      `,
      ...getTypeScriptFixtureTestOptions()
    },
    {
      // defineModel
      filename: 'test.vue',
      code: `
      <script setup>
      defineEmits({'update:foo'() {}})
      const m = defineModel('foo')
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup(_, ctx) {
            return () => h('button', { onClick: () => ctx.emit('foo') })
          }
        }
      </script>
      `
    },
    // Event names that are only known at runtime
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: ['open', 'close'],
        methods: {
          toggle (active) {
            this.$emit(active ? 'close' : 'open')
          }
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      const emit = defineEmits(['save', 'cancel'])
      function choose(choice: 'save' | 'cancel') {
        emit(choice)
      }
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="$emit(isCounting ? 'cancel' : 'count')" />
      </template>
      <script setup>
      defineEmits(['count', 'cancel'])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: ['foo', 'bar'],
        setup(_, { emit }) {
          return { change: (name) => emit(name) }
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
        emits: ['foo', 'bar'],
        setup(_, ctx) {
          return { change: (...args) => ctx.emit(...args) }
        }
      }
      </script>
      `
    },
    // Calls above `defineEmits()`
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const change = () => emit('foo')
      const emit = defineEmits(['foo'])
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const change = (name) => emit(name)
      const emit = defineEmits(['foo', 'bar'])
      </script>
      `
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo', 'count'],
          methods: {
            setFoo () {
              this.$emit('foo', newFoo)
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`count` is defined as emit but never used.',
          line: 4,
          column: 26,
          endLine: 4,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: ['foo', 'bar'],
        methods: {
          click () {
            const vm = this
            vm?.$emit?.('foo')
          }
        }
      }
      </script>
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 24,
          endLine: 4,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="$emit('bar')">Foo</button>
      </template>
      <script>
        export default {
          emits: ['foo', 'bar'],
        }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 7,
          column: 19,
          endLine: 7,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: { foo: null },
        }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 4,
          column: 20,
          endLine: 4,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="$emit('bar')">Bar</button>
      </template>
      <script setup>
        const emit = defineEmits(['foo', 'bar'])
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 6,
          column: 35,
          endLine: 6,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="emit('bar')">Bar</button>
      </template>
      <script setup>
        const emit = defineEmits(['foo', 'bar'])
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 6,
          column: 35,
          endLine: 6,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          methods: {
              setFoo () {
                  custom.$emit('foo', newFoo)
              }
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo', 'bar'],
          setup(_, { emit }) {
            const setFoo = () => {
              emit('foo', newFoo)
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 26,
          endLine: 4,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <button @click="$emit('bar')">Bar</button>
      </template>
      <script>
        // @vue/component
        const Foo = {
          emits: ['foo', 'bar'],
        }
        export default Foo
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 8,
          column: 19,
          endLine: 8,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo', 'bar'],
          setup(_, { emit: customName }) {
            const setFoo = () => customName('foo')
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 26,
          endLine: 4,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup() {
            const setFoo = () => foo.$emit('foo')
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo', 'bar'],
          setup(_, context) {
            const setFoo = () => {
              context.emit('foo', newFoo)
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 26,
          endLine: 4,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo', 'bar', 'baz'],
          setup(_, { emit }) {
            const emitBar = () => {
              emit('bar', newBar)
            }
          },
          methods: {
            setFoo() {
              this.$emit('foo', newFoo)
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`baz` is defined as emit but never used.',
          line: 4,
          column: 33,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
        const emit = defineEmits<{
          (e: 'foo' | 'bar'): void;
        }>()
        const change = () => emit('foo');
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
        const emits = ['foo'];
        defineEmits(emits)
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 3,
          column: 24,
          endLine: 3,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
        defineEmits<{(e: 'foo'): void}>()
      </script>
      `,
      languageOptions: {
        parserOptions: { parser: require.resolve('@typescript-eslint/parser') }
      },
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 3,
          column: 22,
          endLine: 3,
          endColumn: 38
        }
      ]
    },
    {
      code: `
      <script setup lang="ts">
      const emit = defineEmits<{
        foo: [string, number],
        bar: []
      }>()
      const change = () => emit('foo');
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 5,
          column: 9,
          endLine: 5,
          endColumn: 16
        }
      ],
      ...getTypeScriptFixtureTestOptions()
    },
    {
      // defineModel
      filename: 'test.vue',
      code: `
      <script setup>
      defineEmits({'update:foo'() {}})
      defineModel('foo')
      </script>
      `,
      errors: [
        {
          message: '`update:foo` is defined as emit but never used.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 37
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          emits: ['foo'],
          setup(_, ctx) {
            return () => h('button')
          }
        }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const change = () => emit('foo')
      const emit = defineEmits(['foo', 'bar'])
      </script>
      `,
      errors: [
        {
          message: '`bar` is defined as emit but never used.',
          line: 4,
          column: 40,
          endLine: 4,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        emits: ['foo'],
        methods: {
          change (name) {
            this.$parent.$emit(name)
            this.$emit()
          }
        }
      }
      </script>
      `,
      errors: [
        {
          message: '`foo` is defined as emit but never used.',
          line: 4,
          column: 17,
          endLine: 4,
          endColumn: 22
        }
      ]
    }
  ]
})
