/**
 * @author saroj321r-cmd
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-smart-quotes'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-smart-quotes', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
      <template>
        <div title="It's a 'test'">
          <p>It's a "straight" quote.</p>
          <p>{{ t("It's fine!") }}</p>
          <p>{{ t('He said "hi"') }}</p>
          <p>{{ \`It's a "template" literal\` }}</p>
        </div>
      </template>
      `
    },
    // HTML entities should not be reported
    {
      filename: 'test.vue',
      code: `
      <template>
        <p title="It&rsquo;s &ldquo;fine&rdquo;">It&rsquo;s &ldquo;fine&rdquo;</p>
      </template>
      `
    },
    // Unicode escape sequences in JS strings should not be reported
    {
      filename: 'test.vue',
      code: String.raw`
      <template>
        <p>{{ '\u2018\u2019\u201C\u201D' }}</p>
      </template>
      `
    },
    // HTML comments and script blocks are not checked by this template rule
    {
      filename: 'test.vue',
      code: `
      <template>
        <!-- It’s a “comment” -->
        <div>ok</div>
      </template>
      <script>
      const s = "It’s a “script” string"
      </script>
      `
    }
  ],
  invalid: [
    // Issue #3088 example: string literal in mustache expression
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>{{ t('It’s a smart apostrophe!') }}</div>
      </template>
      `,
      output: String.raw`
      <template>
        <div>{{ t('It\'s a smart apostrophe!') }}</div>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 22,
          endLine: 3,
          endColumn: 23
        }
      ]
    },
    // Double-quoted JS string literal in expression
    {
      filename: 'test.vue',
      code: `
      <template>
        <div :title="\`\${msg}\`" :data-msg="'‘hi’'" :data-other='"“hello”"'></div>
      </template>
      `,
      output: `
      <template>
        <div :title="\`\${msg}\`" :data-msg="'\\'hi\\''" :data-other='"\\"hello\\""'></div>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 44,
          endLine: 3,
          endColumn: 45
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 47,
          endLine: 3,
          endColumn: 48
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 65,
          endLine: 3,
          endColumn: 66
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 71,
          endLine: 3,
          endColumn: 72
        }
      ]
    },
    // Opposite quote type inside JS string literal does not need escaping
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>{{ "It’s ‘ok’" }} {{ 'He said “hi”' }}</div>
      </template>
      `,
      output: `
      <template>
        <div>{{ "It's 'ok'" }} {{ 'He said "hi"' }}</div>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 21
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 24
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 26,
          endLine: 3,
          endColumn: 27
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 44,
          endLine: 3,
          endColumn: 45
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 47,
          endLine: 3,
          endColumn: 48
        }
      ]
    },
    // Template literals in expressions
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>{{ \`It’s “\${name}”\` }}</div>
      </template>
      `,
      output: `
      <template>
        <div>{{ \`It's "\${name}"\` }}</div>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 21
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 24
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 31,
          endLine: 3,
          endColumn: 32
        }
      ]
    },
    // HTML text (VText)
    {
      filename: 'test.vue',
      code: `
      <template>
        <p>It’s ‘single’ and “double”.</p>
      </template>
      `,
      output: `
      <template>
        <p>It's 'single' and "double".</p>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 14,
          endLine: 3,
          endColumn: 15
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 17,
          endLine: 3,
          endColumn: 18
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 24,
          endLine: 3,
          endColumn: 25
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 30,
          endLine: 3,
          endColumn: 31
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 37,
          endLine: 3,
          endColumn: 38
        }
      ]
    },
    // HTML attribute values (VLiteral) with double, single, and unquoted values
    {
      filename: 'test.vue',
      code: `
      <template>
        <div title="It’s “great”" alt='‘hi’ “there”' data-x=It’s></div>
      </template>
      `,
      output: `
      <template>
        <div title="It's &quot;great&quot;" alt='&apos;hi&apos; "there"' data-x=It&apos;s></div>
      </template>
      `,
      errors: [
        {
          messageId: 'unexpected',
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 24
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 26,
          endLine: 3,
          endColumn: 27
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 32,
          endLine: 3,
          endColumn: 33
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 40,
          endLine: 3,
          endColumn: 41
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 43,
          endLine: 3,
          endColumn: 44
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 45,
          endLine: 3,
          endColumn: 46
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 51,
          endLine: 3,
          endColumn: 52
        },
        {
          messageId: 'unexpected',
          line: 3,
          column: 63,
          endLine: 3,
          endColumn: 64
        }
      ]
    }
  ]
})
