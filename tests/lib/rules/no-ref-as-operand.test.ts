/**
 * @author Yosuke Ota
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-ref-as-operand'
import vueEslintParser from 'vue-eslint-parser'
import { getTypeScriptFixtureTestOptions } from '../../test-utils/typescript'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-ref-as-operand', rule, {
  valid: [
    `
    import { ref } from 'vue'
    import { storeToRefs } from 'pinia'
    const { current } = storeToRefs(store)
    const selected = ref(null)
    const options = { dependencyObject: current ?? ref(undefined) }
    useRef(selected ?? ref(undefined))
    const value = (selected ?? ref(undefined)).value
    const nested = ready && (selected ?? ref(undefined))
    `,

    `
    import { storeToRefs } from 'other-library'
    const { loading } = storeToRefs(store)
    if (loading) {}
    `,
    `
    import { storeToRefs } from 'pinia'
    const { loading } = storeToRefs(store)
    if (loading.value) {}
    `,

    `
    import { ref } from 'vue'
    const count = ref(0)
    console.log(count.value) // 0

    count.value++
    console.log(count.value) // 1
    `,
    `
    <script>
      import { ref } from 'vue'
      export default {
        setup() {
          const count = ref(0)
          console.log(count.value) // 0

          count.value++
          console.log(count.value) // 1
          return {
            count
          }
        }
      }
    </script>
    `,
    `
    <script>
      import { ref } from '@vue/composition-api'
      export default {
        setup() {
          const count = ref(0)
          console.log(count.value) // 0

          count.value++
          console.log(count.value) // 1
          return {
            count
          }
        }
      }
    </script>
    `,
    `
    import { ref } from 'vue'
    const count = ref(0)
    if (count.value) {}
    switch (count.value) {}
    var foo = -count.value
    var foo = +count.value
    count.value++
    count.value--
    count.value + 1
    1 - count.value
    count.value || other
    count.value && other
    var foo = count.value ? x : y
    `,
    `
    import { ref } from 'vue'
    const foo = ref(true)
    if (bar) foo
    `,
    `
    import { ref } from 'vue'
    const foo = ref(true)
    var a = other || foo // ignore
    var b = other && foo // ignore

    let bar = ref(true)
    var a = bar || other
    var b = bar || other
    `,
    `
    import { ref } from 'vue'
    const foo = ref(true)
    var a = x ? other || foo : other && foo
    var b = (other ?? foo).value
    if ((other || foo).value) {}
    bar(other || foo)
    tag\`\${other || foo}\`

    let baz = ref(true)
    if (other && baz) {}
    `,
    `
    import { ref } from 'vue'
    let count = not_ref(0)

    count++
    `,
    `
    import { ref } from 'vue'
    const foo = ref(0)
    const bar = ref(0)
    var baz = x ? foo : bar
    `,
    `
    import { ref } from 'vue'
    // Probably wrong, but not checked by this rule.
    const {value} = ref(0)
    value++
    `,
    `
    import { ref } from 'vue'
    const count = ref(0)
    function foo() {
      let count = 0
      count++
    }
    `,
    `
    import { ref } from 'unknown'
    const count = ref(0)
    count++
    `,
    `
    import { ref } from 'vue'
    const count = ref
    count++
    `,
    `
    import { ref } from 'vue'
    const count = ref(0)
    foo = count
    `,
    `
    import { ref } from 'vue'
    const count = ref(0)
    const foo = count
    `,
    `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        const foo = shallowRef({})
        foo[bar] = 123
      </script>
    `,
    `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        const foo = shallowRef({})
        const isComp = foo.effect
      </script>
    `,
    `
      <script setup>
        import { useTemplateRef } from 'vue'
        const img = useTemplateRef('img')
        function enlarge() {
          if (!img.value) return
          img.value.classList.add('enlarged')
        }
      </script>
      <template>
        <img ref="img" />
        <button v-if="img" @click="enlarge" />
      </template>
    `,
    `
      <script>
      import { ref } from 'vue'
      let foo;

      if (!foo) {
        foo = ref(5);
      }
      </script>
    `,
    `
      <script>
      import { ref } from 'vue'
      let foo = undefined;

      if (!foo) {
        foo = ref(5);
      }
      </script>
    `,
    `
      <script>
      import { ref } from 'vue'
      const foo = ref(0)
      func(foo)
      function func(foo) {}
      </script>
    `,
    `
      <script>
      import { ref } from 'vue'
      const foo = ref(0)
      tag\`\${foo}\`
      function tag(arr, ...args) {}
      </script>
    `,
    `
    <script setup>
    const model = defineModel();
    console.log(model.value);
    function process() {
      if (model.value) console.log('foo')
    }
    function update(value) {
      model.value = value;
    }
    </script>
    `,
    `
    <script setup>
    const [model, mod] = defineModel();
    console.log(model.value);
    function process() {
      if (model.value) console.log('foo')
    }
    function update(value) {
      model.value = value;
    }
    </script>
    `,
    `
    <script setup>
    const emit = defineEmits(['test'])
    const [model, mod] = defineModel();

    function update() {
      emit('test', model.value)
    }
    </script>
    `,
    `
    <script>
    import { ref, defineComponent } from 'vue'

    export default defineComponent({
      emits: ['incremented'],
      setup(_, ctx) {
        const counter = ref(0)

        ctx.emit('incremented', counter.value)

        return {
          counter
        }
      }
    })
    </script>
    `,
    `
    <script>
    import { ref, defineComponent } from 'vue'

    export default defineComponent({
      emits: ['incremented'],
      setup(_, { emit }) {
        const counter = ref(0)

        emit('incremented', counter.value)

        return {
          counter
        }
      }
    })
    </script>
    `,
    `
    <script>
    import { ref, defineComponent } from 'vue'

    export default defineComponent({
      emits: ['incremented'],
      setup(_, { emit }) {
        const counter = ref(0)

        emit('incremented', counter.value, 'xxx')

        return {
          counter
        }
      }
    })
    </script>
    `,
    `
    <script>
    import { ref, defineComponent } from 'vue'

    export default defineComponent({
      emits: ['incremented'],
      setup(_, { emit }) {
        const counter = ref(0)

        emit('incremented', 'xxx')

        return {
          counter
        }
      }
    })
    </script>
    `,
    `
    <script>
    import { ref, defineComponent } from 'vue'

    export default defineComponent({
      emits: ['incremented'],
      setup(_, { emit }) {
        const counter = ref(0)

        emit('incremented')

        return {
          counter
        }
      }
    })
    </script>
    `,
    ...[
      ':loading="mutation.isLoading.value"',
      ':loading="mutation.isLoading ?? fallback"',
      ':loading="ready && mutation.isLoading"',
      ':loading="ready ?? mutation.isLoading"',
      ':loading="(mutation.isLoading ?? fallback).value"',
      ':loading="isLoading"',
      ':loading="!!isLoading"',
      ':loading="isLoading ? 1 : 0"',
      ':loading="isLoading && ready"',
      ':loading="!!mutation.isLoading.value"',
      '@click="delete mutation.isLoading"',
      ':loading="!!mutation[key]"',
      ':loading="!!optionalMutation?.isLoading"',
      ':loading="!!unknownMutation.isLoading"',
      'v-if="isLoading"',
      ':loading="reactiveMutation.isLoading"',
      ':loading="!!refMutation.isLoading"',
      ':loading="mutation.isLoading"',
      ':loading="!!maybeMutation.isLoading"',
      'v-for="mutation in rows" :loading="!!mutation.isLoading"',
      'v-slot="{ mutation }" :loading="!!mutation.isLoading"',
      ':loading="((mutation) => !!mutation.isLoading)(plainMutation)"',
      ':loading="unknownMutation.isLoading"',
      ':loading="!!plainMutation.isLoading"'
    ].map((binding) => ({
      code: `
      <script setup lang="ts">
      import { ref, reactive } from 'vue'
      import type { Ref, MaybeRef } from 'vue'
      declare const mutation: { isLoading: Ref<boolean> }
      declare const maybeMutation: { isLoading: MaybeRef<boolean> }
      declare const optionalMutation: { isLoading: Ref<boolean> } | undefined
      declare const plainMutation: { isLoading: boolean }
      declare const rows: { isLoading: boolean }[]
      const isLoading = ref(false)
      const reactiveMutation = reactive({ isLoading })
      const refMutation = ref({ isLoading: ref(false) })
      </script>
      <template><div ${binding} /></template>
      `,
      ...getTypeScriptFixtureTestOptions()
    })),
    {
      code: `
      <script setup lang="ts">
      import type { Ref, MaybeRef } from 'vue'
      declare let mutation: { isLoading: Ref<boolean>, maybe: MaybeRef<boolean> }
      declare const other: Ref<boolean>
      delete mutation.isLoading
      mutation.isLoading = other
      const loading = !!mutation.isLoading.value
      const maybe = !!mutation.maybe
      useRef(mutation.isLoading)
      useRef(mutation.isLoading ?? other)
      </script>
      `,
      ...getTypeScriptFixtureTestOptions()
    },
    `
    <script setup>
    const mutation = useMutation()
    const loading = !!mutation.isLoading
    </script>
    <template><div :loading="!!mutation.isLoading" /></template>
    `,
    {
      // typescript-eslint parser without project service
      code: `
      <script setup lang="ts">
      import type { Ref } from 'vue'
      declare function useOk(): Ref<boolean>
      const ok = useOk()
      const msg = ok ? 'yes' : 'no'
      </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      code: `
      <script setup lang="ts">
      import type { MaybeRef, Ref } from 'vue'
      declare function useMaybe(): MaybeRef<number>
      declare function useCount(): number
      declare function useOk(): Ref<boolean>
      const maybe = useMaybe()
      const count = useCount()
      const ok = useOk()
      if (maybe) {}
      count++
      const msg = ok.value ? 'yes' : 'no'
      </script>
      `,
      ...getTypeScriptFixtureTestOptions()
    },
    {
      code: `
      <script setup lang="ts">
      import { ref, type Ref } from 'vue'
      declare function useOk(): Ref<boolean>
      let ok = useOk()
      ok = ref(false)
      </script>
      `,
      ...getTypeScriptFixtureTestOptions()
    }
  ],
  invalid: [
    {
      code: `
      import { ref } from 'vue'
      const selected = ref(null)
      if (selected ?? fallback) {}
      const active = !(ready && (selected ?? fallback))
      `,
      output: `
      import { ref } from 'vue'
      const selected = ref(null)
      if (selected.value ?? fallback) {}
      const active = !(ready && (selected.value ?? fallback))
      `,
      errors: [
        {
          messageId: 'requireDotValue',
          data: { method: 'ref' },
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 19
        },
        {
          messageId: 'requireDotValue',
          data: { method: 'ref' },
          line: 5,
          column: 34,
          endLine: 5,
          endColumn: 42
        }
      ]
    },

    ...[
      ['switch (state.count) {}', 'switch (state.count.value) {}'],
      ['state.count++', 'state.count.value++'],
      ['state.count += 1', 'state.count.value += 1'],
      ['state.count + 1', 'state.count.value + 1'],
      ['state.count && other', 'state.count.value && other'],
      ['if (other && state.count) {}', 'if (other && state.count.value) {}'],
      ['!(other ?? state.count)', '!(other ?? state.count.value)'],
      ['`count: ${state.count}`', '`count: ${state.count.value}`'],
      ['state.count.other', 'state.count.value.other']
    ].map(([statement, fixed]) => {
      const prefix = `<script setup lang="ts">
      import type { Ref } from 'vue'
      declare const state: { count: Ref<number> }
      `
      return {
        code: `${prefix}${statement}
</script>`,
        output: `${prefix}${fixed}
</script>`,
        ...getTypeScriptFixtureTestOptions(),
        errors: [
          {
            messageId: 'requireDotValueOfRef',
            line: 4,
            column: 7 + statement.indexOf('state.count'),
            endLine: 4,
            endColumn: 18 + statement.indexOf('state.count')
          }
        ]
      }
    }),

    {
      code: `
      import { storeToRefs as refs } from 'pinia'
      import * as Pinia from 'pinia'
      const { loading } = refs(store)
      const { count } = Pinia.storeToRefs(store)
      if (loading) {}
      count + 1
      `,
      output: `
      import { storeToRefs as refs } from 'pinia'
      import * as Pinia from 'pinia'
      const { loading } = refs(store)
      const { count } = Pinia.storeToRefs(store)
      if (loading.value) {}
      count.value + 1
      `,
      errors: [
        {
          messageId: 'requireDotValue',
          data: { method: 'storeToRefs' },
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 18
        },
        {
          messageId: 'requireDotValue',
          data: { method: 'storeToRefs' },
          line: 7,
          column: 7,
          endLine: 7,
          endColumn: 12
        }
      ]
    },

    ...[
      [
        '!!(mutation.isLoading ?? fallback)',
        '!!(mutation.isLoading.value ?? fallback)',
        'mutation.isLoading'
      ],
      [
        '!!(ready && mutation.isLoading)',
        '!!(ready && mutation.isLoading.value)',
        'mutation.isLoading'
      ],
      [
        '!!(ready ?? mutation.isLoading)',
        '!!(ready ?? mutation.isLoading.value)',
        'mutation.isLoading'
      ],
      [
        '!!mutation.isLoading',
        '!!mutation.isLoading.value',
        'mutation.isLoading'
      ],
      [
        '!!mutation.nested.isLoading',
        '!!mutation.nested.isLoading.value',
        'mutation.nested.isLoading'
      ],
      ['!!outer.isLoading', '!!outer.isLoading.value', 'outer.isLoading'],
      [
        'mutation.isLoading.other',
        'mutation.isLoading.value.other',
        'mutation.isLoading'
      ],
      [
        'mutation.isLoading ? 1 : 0',
        'mutation.isLoading.value ? 1 : 0',
        'mutation.isLoading'
      ],
      [
        'mutation.isLoading && ready',
        'mutation.isLoading.value && ready',
        'mutation.isLoading'
      ],
      [
        'mutation.isLoading + 1',
        'mutation.isLoading.value + 1',
        'mutation.isLoading'
      ],
      [
        'mutation["isLoading"] ? 1 : 0',
        'mutation["isLoading"].value ? 1 : 0',
        'mutation["isLoading"]'
      ]
    ].map(([expression, fixed, operand]) => {
      const script = `
      <script setup lang="ts">
      import type { Ref, ShallowRef } from 'vue'
      declare const mutation: { isLoading: Ref<boolean>, nested: { isLoading: Ref<boolean> } }
      declare const outer: ShallowRef<{ isLoading: Ref<boolean> }>
      </script>
      `
      return {
        code: `${script}<template><div :loading="${expression.replaceAll('"', "'")}" /></template>`,
        output: `${script}<template><div :loading="${fixed.replaceAll('"', "'")}" /></template>`,
        ...getTypeScriptFixtureTestOptions(),
        errors: [
          {
            messageId: 'requireDotValueOfRef',
            line: 7,
            column:
              1 +
              '      <template><div :loading="'.length +
              expression.indexOf(operand),
            endLine: 7,
            endColumn:
              1 +
              '      <template><div :loading="'.length +
              expression.indexOf(operand) +
              operand.length
          }
        ]
      }
    }),
    ...['if', 'else-if', 'show'].flatMap((directive) =>
      [false, true].map((fallback) => ({
        code: `
      <script setup lang="ts">
      import type { Ref } from 'vue'
      declare const mutation: { isLoading: Ref<boolean> }
      </script>
      <template><div v-${directive}="mutation.isLoading${fallback ? ' ?? fallbackRef' : ''}" /></template>
      `,
        output: `
      <script setup lang="ts">
      import type { Ref } from 'vue'
      declare const mutation: { isLoading: Ref<boolean> }
      </script>
      <template><div v-${directive}="mutation.isLoading.value${fallback ? ' ?? fallbackRef' : ''}" /></template>
      `,
        ...getTypeScriptFixtureTestOptions(),
        errors: [
          {
            messageId: 'requireDotValueOfRef',
            line: 6,
            column: 1 + `      <template><div v-${directive}="`.length,
            endLine: 6,
            endColumn:
              1 +
              `      <template><div v-${directive}="mutation.isLoading`.length
          }
        ]
      }))
    ),
    {
      code: `
      <script setup lang="ts">
      import type { Ref } from 'vue'
      declare const mutation: { isLoading: Ref<boolean> }
      if (mutation.isLoading) {}
      const loading = !!mutation.isLoading
      const label = mutation.isLoading ? 'yes' : 'no'
      </script>
      `,
      output: `
      <script setup lang="ts">
      import type { Ref } from 'vue'
      declare const mutation: { isLoading: Ref<boolean> }
      if (mutation.isLoading.value) {}
      const loading = !!mutation.isLoading.value
      const label = mutation.isLoading.value ? 'yes' : 'no'
      </script>
      `,
      ...getTypeScriptFixtureTestOptions(),
      errors: [
        {
          messageId: 'requireDotValueOfRef',
          line: 5,
          column: 11,
          endLine: 5,
          endColumn: 29
        },
        {
          messageId: 'requireDotValueOfRef',
          line: 6,
          column: 25,
          endLine: 6,
          endColumn: 43
        },
        {
          messageId: 'requireDotValueOfRef',
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 39
        }
      ]
    },

    {
      code: `
      import { ref } from 'vue'
      let count = ref(0)

      count++ // error
      console.log(count + 1) // error
      console.log(1 + count) // error
      `,
      output: `
      import { ref } from 'vue'
      let count = ref(0)

      count.value++ // error
      console.log(count.value + 1) // error
      console.log(1 + count.value) // error
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 7,
          endLine: 5,
          endColumn: 12
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 6,
          column: 19,
          endLine: 6,
          endColumn: 24
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 7,
          column: 23,
          endLine: 7,
          endColumn: 28
        }
      ]
    },
    {
      code: `
      <script>
        import { ref } from 'vue'
        export default {
          setup() {
            let count = ref(0)

            count++ // error
            console.log(count + 1) // error
            console.log(1 + count) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      output: `
      <script>
        import { ref } from 'vue'
        export default {
          setup() {
            let count = ref(0)

            count.value++ // error
            console.log(count.value + 1) // error
            console.log(1 + count.value) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 9,
          column: 25,
          endLine: 9,
          endColumn: 30
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 29,
          endLine: 10,
          endColumn: 34
        }
      ]
    },
    {
      code: `
      <script>
        import { ref } from '@vue/composition-api'
        export default {
          setup() {
            let count = ref(0)

            count++ // error
            console.log(count + 1) // error
            console.log(1 + count) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      output: `
      <script>
        import { ref } from '@vue/composition-api'
        export default {
          setup() {
            let count = ref(0)

            count.value++ // error
            console.log(count.value + 1) // error
            console.log(1 + count.value) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 9,
          column: 25,
          endLine: 9,
          endColumn: 30
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 29,
          endLine: 10,
          endColumn: 34
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      const foo = ref(true)
      if (foo) {
        //
      }
      `,
      output: `
      import { ref } from 'vue'
      const foo = ref(true)
      if (foo.value) {
        //
      }
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 11,
          endLine: 4,
          endColumn: 14
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      const foo = ref(true)
      switch (foo) {
        //
      }
      `,
      output: `
      import { ref } from 'vue'
      const foo = ref(true)
      switch (foo.value) {
        //
      }
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 15,
          endLine: 4,
          endColumn: 18
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      const foo = ref(0)
      var a = -foo
      var b = +foo
      var c = !foo
      var d = ~foo
      `,
      output: `
      import { ref } from 'vue'
      const foo = ref(0)
      var a = -foo.value
      var b = +foo.value
      var c = !foo.value
      var d = ~foo.value
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 16,
          endLine: 4,
          endColumn: 19
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 16,
          endLine: 5,
          endColumn: 19
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 6,
          column: 16,
          endLine: 6,
          endColumn: 19
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 7,
          column: 16,
          endLine: 7,
          endColumn: 19
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      let foo = ref(0)
      foo += 1
      foo -= 1
      baz += foo
      baz -= foo
      `,
      output: `
      import { ref } from 'vue'
      let foo = ref(0)
      foo.value += 1
      foo.value -= 1
      baz += foo.value
      baz -= foo.value
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 7,
          endLine: 4,
          endColumn: 10
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 7,
          endLine: 5,
          endColumn: 10
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 6,
          column: 14,
          endLine: 6,
          endColumn: 17
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 17
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      const foo = ref(true)
      var a = foo || other
      var b = foo && other
      `,
      output: `
      import { ref } from 'vue'
      const foo = ref(true)
      var a = foo.value || other
      var b = foo.value && other
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 15,
          endLine: 4,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 18
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      const foo = ref(true)
      if (other && foo) {}
      if (a || (b && foo)) {}
      var c = !(other ?? foo)
      var d = other || foo ? x : y
      switch (other || foo) {}
      var e = (other || foo) + 1
      var f = \`\${other || foo}\`
      `,
      output: `
      import { ref } from 'vue'
      const foo = ref(true)
      if (other && foo.value) {}
      if (a || (b && foo.value)) {}
      var c = !(other ?? foo.value)
      var d = other || foo.value ? x : y
      switch (other || foo.value) {}
      var e = (other || foo.value) + 1
      var f = \`\${other || foo.value}\`
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 20,
          endLine: 4,
          endColumn: 23
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 22,
          endLine: 5,
          endColumn: 25
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 6,
          column: 26,
          endLine: 6,
          endColumn: 29
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 7,
          column: 24,
          endLine: 7,
          endColumn: 27
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 8,
          column: 24,
          endLine: 8,
          endColumn: 27
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 9,
          column: 25,
          endLine: 9,
          endColumn: 28
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 27,
          endLine: 10,
          endColumn: 30
        }
      ]
    },
    {
      code: `
      import { ref } from 'vue'
      let foo = ref(true)
      var a = foo ? x : y
      `,
      output: `
      import { ref } from 'vue'
      let foo = ref(true)
      var a = foo.value ? x : y
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 15,
          endLine: 4,
          endColumn: 18
        }
      ]
    },
    {
      code: `
      <script>
        import { ref } from 'vue'
        let count = ref(0)
        export default {
          setup() {
            count++ // error
            console.log(count + 1) // error
            console.log(1 + count) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      output: `
      <script>
        import { ref } from 'vue'
        let count = ref(0)
        export default {
          setup() {
            count.value++ // error
            console.log(count.value + 1) // error
            console.log(1 + count.value) // error
            return {
              count
            }
          }
        }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 7,
          column: 13,
          endLine: 7,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 8,
          column: 25,
          endLine: 8,
          endColumn: 30
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 9,
          column: 29,
          endLine: 9,
          endColumn: 34
        }
      ]
    },
    {
      code: `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        let count = ref(0)
        let cntcnt = computed(()=>count.value+count.value)

        const state = reactive({
          foo: 1,
          bar: 2
        })

        const fooRef = toRef(state, 'foo')

        let value = 'hello'
        const cref = customRef((track, trigger) => {
          return {
            get() {
              track()
              return value
            },
            set(newValue) {
              clearTimeout(timeout)
              timeout = setTimeout(() => {
                value = newValue
                trigger()
              }, delay)
            }
          }
        })

        const foo = shallowRef({})

        count++ // error
        cntcnt++ // error

        const s = \`\${fooRef} : \${cref}\` // error x 2

        const n = foo + 1 // error
      </script>
      `,
      output: `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        let count = ref(0)
        let cntcnt = computed(()=>count.value+count.value)

        const state = reactive({
          foo: 1,
          bar: 2
        })

        const fooRef = toRef(state, 'foo')

        let value = 'hello'
        const cref = customRef((track, trigger) => {
          return {
            get() {
              track()
              return value
            },
            set(newValue) {
              clearTimeout(timeout)
              timeout = setTimeout(() => {
                value = newValue
                trigger()
              }, delay)
            }
          }
        })

        const foo = shallowRef({})

        count.value++ // error
        cntcnt.value++ // error

        const s = \`\${fooRef.value} : \${cref.value}\` // error x 2

        const n = foo.value + 1 // error
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 33,
          column: 9,
          endLine: 33,
          endColumn: 14
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `computed()`.',
          line: 34,
          column: 9,
          endLine: 34,
          endColumn: 15
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `toRef()`.',
          line: 36,
          column: 22,
          endLine: 36,
          endColumn: 28
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `customRef()`.',
          line: 36,
          column: 34,
          endLine: 36,
          endColumn: 38
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `shallowRef()`.',
          line: 38,
          column: 19,
          endLine: 38,
          endColumn: 22
        }
      ]
    },
    {
      code: `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        const foo = shallowRef({})
        foo.bar = 123
      </script>
      `,
      output: `
      <script>
        import { ref, computed, toRef, customRef, shallowRef } from 'vue'
        const foo = shallowRef({})
        foo.value.bar = 123
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `shallowRef()`.',
          line: 5,
          column: 9,
          endLine: 5,
          endColumn: 12
        }
      ]
    },
    {
      code: `
      <script setup>
        import { useTemplateRef, watch } from 'vue'
        const props = defineProps(['src'])
        const img = useTemplateRef('img')
        watch(
          () => props.src,
          () => {
            if (typeof window == 'undefined' || typeof img == 'undefined') return
            img.value.classList.remove('loaded')
          }
        )
      </script>
      `,
      output: `
      <script setup>
        import { useTemplateRef, watch } from 'vue'
        const props = defineProps(['src'])
        const img = useTemplateRef('img')
        watch(
          () => props.src,
          () => {
            if (typeof window == 'undefined' || typeof img.value == 'undefined') return
            img.value.classList.remove('loaded')
          }
        )
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `useTemplateRef()`.',
          line: 9,
          column: 56,
          endLine: 9,
          endColumn: 59
        }
      ]
    },
    {
      code: `
      <script>
        import { ref } from 'vue'
        const foo = ref(123)
        const bar = foo?.bar
      </script>
      `,
      output: `
      <script>
        import { ref } from 'vue'
        const foo = ref(123)
        const bar = foo.value?.bar
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 21,
          endLine: 5,
          endColumn: 24
        }
      ]
    },
    {
      code: `
      <script>
      import { ref } from 'vue'
      let foo = undefined;

      if (!foo) {
        foo = ref(5);
      }
      let bar = foo;
      bar = 4;
      </script>
      `,
      output: `
      <script>
      import { ref } from 'vue'
      let foo = undefined;

      if (!foo) {
        foo = ref(5);
      }
      let bar = foo;
      bar.value = 4;
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 7,
          endLine: 10,
          endColumn: 10
        }
      ]
    },
    {
      code: `
      <script>
      let model = defineModel();
      console.log(model);
      function process() {
        if (model) console.log('foo')
      }
      function update(value) {
        model = value;
      }
      </script>
      `,
      output: `
      <script>
      let model = defineModel();
      console.log(model);
      function process() {
        if (model.value) console.log('foo')
      }
      function update(value) {
        model.value = value;
      }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `defineModel()`.',
          line: 6,
          column: 13,
          endLine: 6,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `defineModel()`.',
          line: 9,
          column: 9,
          endLine: 9,
          endColumn: 14
        }
      ]
    },
    {
      code: `
      <script setup>
      let [model, mod] = defineModel();
      console.log(model);
      function process() {
        if (model) console.log('foo')
      }
      function update(value) {
        model = value;
      }
      </script>
      `,
      output: `
      <script setup>
      let [model, mod] = defineModel();
      console.log(model);
      function process() {
        if (model.value) console.log('foo')
      }
      function update(value) {
        model.value = value;
      }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `defineModel()`.',
          line: 6,
          column: 13,
          endLine: 6,
          endColumn: 18
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `defineModel()`.',
          line: 9,
          column: 9,
          endLine: 9,
          endColumn: 14
        }
      ]
    },
    {
      code: `
      <script setup>
      import { ref } from 'vue'
      const emits = defineEmits(['test'])
      const count = ref(0)

      function update() {
        emits('test', count)
      }
      </script>
      `,
      output: `
      <script setup>
      import { ref } from 'vue'
      const emits = defineEmits(['test'])
      const count = ref(0)

      function update() {
        emits('test', count.value)
      }
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 8,
          column: 23,
          endLine: 8,
          endColumn: 28
        }
      ]
    },
    {
      code: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, ctx) {
          const counter = ref(0)

          ctx.emit('incremented', counter)

          return {
            counter
          }
        }
      })
      </script>
      `,
      output: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, ctx) {
          const counter = ref(0)

          ctx.emit('incremented', counter.value)

          return {
            counter
          }
        }
      })
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 35,
          endLine: 10,
          endColumn: 42
        }
      ]
    },
    {
      code: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, { emit }) {
          const counter = ref(0)

          emit('incremented', counter)

          return {
            counter
          }
        }
      })
      </script>
      `,
      output: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, { emit }) {
          const counter = ref(0)

          emit('incremented', counter.value)

          return {
            counter
          }
        }
      })
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 31,
          endLine: 10,
          endColumn: 38
        }
      ]
    },
    {
      code: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, { emit }) {
          const counter = ref(0)

          emit('incremented', 'xxx', counter)

          return {
            counter
          }
        }
      })
      </script>
      `,
      output: `
      <script>
      import { ref, defineComponent } from 'vue'

      export default defineComponent({
        emits: ['incremented'],
        setup(_, { emit }) {
          const counter = ref(0)

          emit('incremented', 'xxx', counter.value)

          return {
            counter
          }
        }
      })
      </script>
      `,
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 10,
          column: 38,
          endLine: 10,
          endColumn: 45
        }
      ]
    },
    // Auto-import
    {
      code: `
      let count = ref(0)

      count++ // error
      console.log(count + 1) // error
      console.log(1 + count) // error
      `,
      output: `
      let count = ref(0)

      count.value++ // error
      console.log(count.value + 1) // error
      console.log(1 + count.value) // error
      `,
      languageOptions: {
        globals: {
          ref: 'readonly'
        }
      },
      errors: [
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 4,
          column: 7,
          endLine: 4,
          endColumn: 12
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 5,
          column: 19,
          endLine: 5,
          endColumn: 24
        },
        {
          message:
            'Must use `.value` to read or write the value wrapped by `ref()`.',
          line: 6,
          column: 23,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      code: `
      <script setup lang="ts">
      import { ref } from 'vue'
      const useMyRef = () => ref(true)
      const ctx = useMyRef()
      if (ctx) {}
      </script>
      `,
      output: `
      <script setup lang="ts">
      import { ref } from 'vue'
      const useMyRef = () => ref(true)
      const ctx = useMyRef()
      if (ctx.value) {}
      </script>
      `,
      ...getTypeScriptFixtureTestOptions(),
      errors: [
        {
          message: 'Must use `.value` to read or write the value of a ref.',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 14
        }
      ]
    },
    {
      code: `
      <script setup lang="ts">
      import type { ComputedRef, Ref, ShallowRef } from 'vue'
      declare function useOk(): Ref<boolean>
      declare function useDouble(): ComputedRef<number>
      declare function useList(): ShallowRef<string[]>
      const ok = useOk()
      const double = useDouble()
      const list = useList()
      const msg = ok ? 'yes' : 'no'
      const next = double + 1
      const text = \`\${list}\`
      </script>
      `,
      output: `
      <script setup lang="ts">
      import type { ComputedRef, Ref, ShallowRef } from 'vue'
      declare function useOk(): Ref<boolean>
      declare function useDouble(): ComputedRef<number>
      declare function useList(): ShallowRef<string[]>
      const ok = useOk()
      const double = useDouble()
      const list = useList()
      const msg = ok.value ? 'yes' : 'no'
      const next = double.value + 1
      const text = \`\${list.value}\`
      </script>
      `,
      ...getTypeScriptFixtureTestOptions(),
      errors: [
        {
          message: 'Must use `.value` to read or write the value of a ref.',
          line: 10,
          column: 19,
          endLine: 10,
          endColumn: 21
        },
        {
          message: 'Must use `.value` to read or write the value of a ref.',
          line: 11,
          column: 20,
          endLine: 11,
          endColumn: 26
        },
        {
          message: 'Must use `.value` to read or write the value of a ref.',
          line: 12,
          column: 23,
          endLine: 12,
          endColumn: 27
        }
      ]
    }
  ]
})
