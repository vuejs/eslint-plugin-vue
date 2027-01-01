/**
 * @author Yosuke Ota
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-lifecycle-after-await'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-lifecycle-after-await', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onMounted} from 'vue'
      export default {
        async setup() {
          onMounted(() => { /* ... */ }) // ok

          await doSomething()
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onMounted} from 'vue'
      export default {
        async setup() {
          onMounted(() => { /* ... */ })
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onErrorCaptured, onMounted, onRenderTracked, onRenderTriggered, onUnmounted, onUpdated, onActivated, onDeactivated} from 'vue'
      export default {
        async setup() {
          onBeforeMount(() => { /* ... */ })
          onBeforeUnmount(() => { /* ... */ })
          onBeforeUpdate(() => { /* ... */ })
          onErrorCaptured(() => { /* ... */ })
          onMounted(() => { /* ... */ })
          onRenderTracked(() => { /* ... */ })
          onRenderTriggered(() => { /* ... */ })
          onUnmounted(() => { /* ... */ })
          onUpdated(() => { /* ... */ })
          onActivated(() => { /* ... */ })
          onDeactivated(() => { /* ... */ })

          await doSomething()
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onMounted} from 'vue'
      export default {
        async _setup() {
          await doSomething()

          onMounted(() => { /* ... */ }) // error
        }
      }
      </script>
      `
    },
    // has target
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onErrorCaptured, onMounted, onRenderTracked, onRenderTriggered, onUnmounted, onUpdated, onActivated, onDeactivated} from 'vue'
      export default {
        async setup() {
          await doSomething()

          onBeforeMount(() => { /* ... */ }, instance)
          onBeforeUnmount(() => { /* ... */ }, instance)
          onBeforeUpdate(() => { /* ... */ }, instance)
          onErrorCaptured(() => { /* ... */ }, instance)
          onMounted(() => { /* ... */ }, instance)
          onRenderTracked(() => { /* ... */ }, instance)
          onRenderTriggered(() => { /* ... */ }, instance)
          onUnmounted(() => { /* ... */ }, instance)
          onUpdated(() => { /* ... */ }, instance)
          onActivated(() => { /* ... */ }, instance)
          onDeactivated(() => { /* ... */ }, instance)
        }
      }
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import {onMounted} from 'vue'
      onMounted(() => { /* ... */ })
      await doSomething()
      </script>
      `,
      languageOptions: { ecmaVersion: 2022 }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      await doSomething()
      </script>
      <script>
      import {onMounted} from 'vue'
      onMounted(() => { /* ... */ }) // not error
      </script>
      `,
      languageOptions: { ecmaVersion: 2022 }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      </script>
      <script>
      import {onMounted} from 'vue'
      await doSomething()
      onMounted(() => { /* ... */ }) // not error
      </script>
      `,
      languageOptions: { ecmaVersion: 2022 }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      import {onMounted} from 'vue'
      await doSomething()

      onMounted(() => { /* ... */ }) // not error
      </script>
      `,
      languageOptions: { ecmaVersion: 2022 }
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onMounted} from 'vue'
      export default {
        async setup() {
          await doSomething()

          onMounted(() => { /* ... */ }) // error
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 8,
          column: 11,
          endLine: 8,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onBeforeMount, onBeforeUnmount, onBeforeUpdate, onErrorCaptured, onMounted, onRenderTracked, onRenderTriggered, onUnmounted, onUpdated, onActivated, onDeactivated} from 'vue'
      export default {
        async setup() {
          await doSomething()

          onBeforeMount(() => { /* ... */ })
          onBeforeUnmount(() => { /* ... */ })
          onBeforeUpdate(() => { /* ... */ })
          onErrorCaptured(() => { /* ... */ })
          onMounted(() => { /* ... */ })
          onRenderTracked(() => { /* ... */ })
          onRenderTriggered(() => { /* ... */ })
          onUnmounted(() => { /* ... */ })
          onUpdated(() => { /* ... */ })
          onActivated(() => { /* ... */ })
          onDeactivated(() => { /* ... */ })
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 8,
          column: 11,
          endLine: 8,
          endColumn: 45
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 47
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 10,
          column: 11,
          endLine: 10,
          endColumn: 46
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 11,
          column: 11,
          endLine: 11,
          endColumn: 47
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 12,
          column: 11,
          endLine: 12,
          endColumn: 41
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 13,
          column: 11,
          endLine: 13,
          endColumn: 47
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 14,
          column: 11,
          endLine: 14,
          endColumn: 49
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 15,
          column: 11,
          endLine: 15,
          endColumn: 43
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 16,
          column: 11,
          endLine: 16,
          endColumn: 41
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 17,
          column: 11,
          endLine: 17,
          endColumn: 43
        },
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 18,
          column: 11,
          endLine: 18,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      import {onMounted} from 'vue'
      export default {
        async setup() {
          await doSomething()

          onMounted?.(() => { /* ... */ }) // error
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Lifecycle hooks are forbidden after an `await` expression.',
          line: 8,
          column: 11,
          endLine: 8,
          endColumn: 43
        }
      ]
    }
  ]
})
