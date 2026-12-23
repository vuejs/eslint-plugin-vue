/**
 * @author Wayne Zhang
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/restricted-component-names'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('restricted-component-names', rule, {
  valid: [
    '<template><keep-alive></keep-alive></template>',
    '<template><button/></template>',
    {
      filename: 'test.vue',
      code: `
      <template>
        <foo-button/>
        <div-bar/>
      </template>
      `,
      options: [{ allow: ['/^foo-/', '/-bar$/'] }]
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
      <template>
        <Button/>
        <foo-button/>
      </template>
      `,
      errors: [
        {
          message: 'Component name "Button" is not allowed.',
          line: 3,
          column: 9,
          endLine: 3,
          endColumn: 18
        },
        {
          message: 'Component name "foo-button" is not allowed.',
          line: 4,
          column: 9,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <bar-button/>
        <foo/>
      </template>
      `,
      options: [{ allow: ['/^foo-/', 'bar'] }],
      errors: [
        {
          message: 'Component name "bar-button" is not allowed.',
          line: 3,
          column: 9,
          endLine: 3,
          endColumn: 22
        },
        {
          message: 'Component name "foo" is not allowed.',
          line: 4,
          column: 9,
          endLine: 4,
          endColumn: 15
        }
      ]
    }
  ]
})
