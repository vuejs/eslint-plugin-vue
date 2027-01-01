/**
 * @author Toru Nagashima
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/v-slot-style'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: { parser: vueEslintParser, ecmaVersion: 2015 }
})

tester.run('v-slot-style', rule, {
  valid: [
    `
      <template>
        <my-component v-slot="data">
          <template #default></template>
          <template #foo></template>
        </my-component>
      </template>
    `,
    {
      code: `
        <template>
          <template>
            <my-component #default="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: ['shorthand']
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot:default="data">
              <template v-slot:default></template>
              <template v-slot:foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: ['longform']
    },

    {
      code: `
        <template>
          <template>
            <my-component #default="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ atComponent: 'shorthand' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot:default="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ atComponent: 'longform' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ atComponent: 'v-slot' }]
    },

    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ default: 'shorthand' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template v-slot:default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ default: 'longform' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template v-slot></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ default: 'v-slot' }]
    },

    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template #default></template>
              <template #foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ named: 'shorthand' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component v-slot="data">
              <template #default></template>
              <template v-slot:foo></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ named: 'longform' }]
    },
    {
      code: `
        <template>
          <template>
            <my-component>
              <template v-slot:[default]></template>
            </my-component>
          </template>
        </template>
      `,
      options: [{ named: 'longform' }]
    }
  ],

  invalid: [
    {
      code: `
        <template>
          <my-component #default="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component v-slot="data"></my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected 'v-slot' instead of '#default'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 40
        }
      ]
    },
    {
      code: `
        <template>
          <my-component v-slot:default="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component v-slot="data"></my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected 'v-slot' instead of 'v-slot:default'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 46
        }
      ]
    },
    {
      code: `
        <template>
          <my-component v-slot:default="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component #default="data"></my-component>
        </template>
      `,
      options: [{ atComponent: 'shorthand' }],
      errors: [
        {
          message: "Expected '#default' instead of 'v-slot:default'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 46
        }
      ]
    },
    {
      code: `
        <template>
          <my-component v-slot="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component #default="data"></my-component>
        </template>
      `,
      options: [{ atComponent: 'shorthand' }],
      errors: [
        {
          message: "Expected '#default' instead of 'v-slot'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 38
        }
      ]
    },
    {
      code: `
        <template>
          <my-component #default="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component v-slot:default="data"></my-component>
        </template>
      `,
      options: [{ atComponent: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:default' instead of '#default'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 40
        }
      ]
    },
    {
      code: `
        <template>
          <my-component v-slot="data"></my-component>
        </template>
      `,
      output: `
        <template>
          <my-component v-slot:default="data"></my-component>
        </template>
      `,
      options: [{ atComponent: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:default' instead of 'v-slot'.",
          line: 3,
          column: 25,
          endLine: 3,
          endColumn: 38
        }
      ]
    },

    {
      code: `
        <template>
          <my-component>
            <template v-slot></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template #default></template>
          </my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected '#default' instead of 'v-slot'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 29
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template v-slot:default></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template #default></template>
          </my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected '#default' instead of 'v-slot:default'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 37
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template #default></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot:default></template>
          </my-component>
        </template>
      `,
      options: [{ default: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:default' instead of '#default'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 31
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template v-slot></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot:default></template>
          </my-component>
        </template>
      `,
      options: [{ default: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:default' instead of 'v-slot'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 29
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template #default></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot></template>
          </my-component>
        </template>
      `,
      options: [{ default: 'v-slot' }],
      errors: [
        {
          message: "Expected 'v-slot' instead of '#default'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 31
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template v-slot:default></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot></template>
          </my-component>
        </template>
      `,
      options: [{ default: 'v-slot' }],
      errors: [
        {
          message: "Expected 'v-slot' instead of 'v-slot:default'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 37
        }
      ]
    },

    {
      code: `
        <template>
          <my-component>
            <template v-slot:foo></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template #foo></template>
          </my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected '#foo' instead of 'v-slot:foo'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 33
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template #foo></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot:foo></template>
          </my-component>
        </template>
      `,
      options: [{ named: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:foo' instead of '#foo'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 27
        }
      ]
    },

    {
      code: `
        <template>
          <my-component>
            <template v-slot:[foo]></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template #[foo]></template>
          </my-component>
        </template>
      `,
      errors: [
        {
          message: "Expected '#[foo]' instead of 'v-slot:[foo]'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 35
        }
      ]
    },
    {
      code: `
        <template>
          <my-component>
            <template #[foo]></template>
          </my-component>
        </template>
      `,
      output: `
        <template>
          <my-component>
            <template v-slot:[foo]></template>
          </my-component>
        </template>
      `,
      options: [{ named: 'longform' }],
      errors: [
        {
          message: "Expected 'v-slot:[foo]' instead of '#[foo]'.",
          line: 4,
          column: 23,
          endLine: 4,
          endColumn: 29
        }
      ]
    }
  ]
})
