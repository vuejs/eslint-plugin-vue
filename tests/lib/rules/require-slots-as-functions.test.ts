/**
 * @author Yosuke Ota
 * See LICENSE file in root directory for full license.
 */
import rule from '../../../lib/rules/require-slots-as-functions'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const ruleTester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})
ruleTester.run('require-slots-as-functions', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        render (h) {
          var children = this.$slots.default()
          var children = this.$slots.default && this.$slots.default()

          return h('div', this.$slots.default)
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
        render (h) {
          var children = unknown.$slots.default
          var children = unknown.$slots.default.filter(test)

          return h('div', [...children])
        }
      }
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
        render (h) {
          var children = this.$slots.default
          var children = this.$slots.default.filter(test)

          return h('div', [...children])
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Property in `$slots` should be used as a function.',
          line: 5,
          column: 38,
          endLine: 5,
          endColumn: 45
        },
        {
          message: 'Property in `$slots` should be used as a function.',
          line: 6,
          column: 38,
          endLine: 6,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        render (h) {
          var bar = this.$slots.foo?.bar // NG
          var bar = this.$slots.foo?.() // OK
          var bar = (this.$slots?.foo)?.bar // NG
          var bar = (this.$slots?.foo)?.() // OK
          var bar = (this?.$slots)?.foo?.bar // NG
          var bar = (this?.$slots)?.foo?.() // OK
          return h('div', bar)
        }
      }
      </script>
      `,
      errors: [
        {
          message: 'Property in `$slots` should be used as a function.',
          line: 5,
          column: 33,
          endLine: 5,
          endColumn: 36
        },
        {
          message: 'Property in `$slots` should be used as a function.',
          line: 7,
          column: 35,
          endLine: 7,
          endColumn: 38
        },
        {
          message: 'Property in `$slots` should be used as a function.',
          line: 9,
          column: 37,
          endLine: 9,
          endColumn: 40
        }
      ]
    }
  ]
})
