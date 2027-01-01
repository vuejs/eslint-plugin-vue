/**
 * @author Yosuke Ota <https://github.com/ota-meshi>
 * See LICENSE file in root directory for full license.
 */
import type { Linter as ESLintLinter } from 'eslint'
import { Linter } from '../eslint-compat'
import parser from 'vue-eslint-parser'
import plugin from '../..'

describe("Don't crash even if without vue SFC.", () => {
  const code = 'var a = 1'

  for (const [key, rule] of Object.entries(plugin.rules)) {
    const ruleId = `vue/${key}`

    it(ruleId, () => {
      const linter = new Linter()
      const config: ESLintLinter.Config = {
        languageOptions: {
          parser,
          ecmaVersion: 2015
        },
        plugins: {
          vue: {
            rules: {
              [key]: rule
            }
          }
        },
        rules: {
          [ruleId]: 'error'
        }
      }
      linter.verifyAndFix(code, config, 'test.js')
    })
  }
})
