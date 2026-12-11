/**
 * @author Valentin Yushkevich
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-content-outside-block'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: { parser: vueEslintParser, ecmaVersion: 2020 }
})

tester.run('no-content-outside-block', rule as RuleModule, {
  valid: [
    {
      filename: 'test.vue',
      code: ''
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>666</div>
        </template>

        <script>
          export default {}
        </script>

        <style>
          div {
            color: red;
          }
        </style>
      `
    },
    {
      // only a `<script>` block
      filename: 'test.vue',
      code: `
        <script>
          console.log(1)
        </script>
      `
    },
    {
      // HTML comments outside of the blocks are allowed
      filename: 'test.vue',
      code: `
        <!-- leading comment -->
        <template>
          <div>666</div>
        </template>
        <!-- comment between the blocks -->
        <script>
          export default {}
        </script>
        <!-- trailing comment -->
      `
    },
    {
      // custom blocks are elements, not stray content
      filename: 'test.vue',
      code: `
        <docs>
          Some documentation.
        </docs>

        <i18n>
          { "en": { "hello": "hello" } }
        </i18n>

        <template>
          <div>666</div>
        </template>
      `
    },
    {
      // not a `.vue` file
      filename: 'test.js',
      code: 'console.log(1)'
    }
  ],
  invalid: [
    {
      // content between the blocks
      filename: 'test.vue',
      code: `
        <template>
          <div>666</div>
        </template>

        console.log(1);

        <script>
          console.log(2);
        </script>
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 6,
          column: 9,
          endLine: 6,
          endColumn: 24,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <template>
          <div>666</div>
        </template>

        

        <script>
          console.log(2);
        </script>
      `
            }
          ]
        }
      ]
    },
    {
      // content before the first block
      filename: 'test.vue',
      code: `
        hello world

        <template>
          <div>666</div>
        </template>
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 2,
          column: 9,
          endLine: 2,
          endColumn: 20,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        

        <template>
          <div>666</div>
        </template>
      `
            }
          ]
        }
      ]
    },
    {
      // content after the last block
      filename: 'test.vue',
      code: `
        <template>
          <div>666</div>
        </template>

        trailing text
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 6,
          column: 9,
          endLine: 6,
          endColumn: 22,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <template>
          <div>666</div>
        </template>

        
      `
            }
          ]
        }
      ]
    },
    {
      // multiple separate runs
      filename: 'test.vue',
      code: `
        before

        <template>
          <div>666</div>
        </template>

        middle

        <script>
          export default {}
        </script>

        after
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 2,
          column: 9,
          endLine: 2,
          endColumn: 15,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        

        <template>
          <div>666</div>
        </template>

        middle

        <script>
          export default {}
        </script>

        after
      `
            }
          ]
        },
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 8,
          column: 9,
          endLine: 8,
          endColumn: 15,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        before

        <template>
          <div>666</div>
        </template>

        

        <script>
          export default {}
        </script>

        after
      `
            }
          ]
        },
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 14,
          column: 9,
          endLine: 14,
          endColumn: 14,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        before

        <template>
          <div>666</div>
        </template>

        middle

        <script>
          export default {}
        </script>

        
      `
            }
          ]
        }
      ]
    },
    {
      // a multi-line run is reported once, without the surrounding blank lines
      filename: 'test.vue',
      code: `
        <template>
          <div>666</div>
        </template>

        console.log(1);
        console.log(2);

        <script>
          export default {}
        </script>
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 6,
          column: 9,
          endLine: 7,
          endColumn: 24,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <template>
          <div>666</div>
        </template>

        

        <script>
          export default {}
        </script>
      `
            }
          ]
        }
      ]
    },
    {
      // a file without any block
      filename: 'test.vue',
      code: 'hello',
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 1,
          column: 1,
          endLine: 1,
          endColumn: 6,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: ''
            }
          ]
        }
      ]
    },
    {
      // content around a custom block
      filename: 'test.vue',
      code: `
        <docs>
          Some documentation.
        </docs>

        stray

        <template>
          <div>666</div>
        </template>
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 6,
          column: 9,
          endLine: 6,
          endColumn: 14,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <docs>
          Some documentation.
        </docs>

        

        <template>
          <div>666</div>
        </template>
      `
            }
          ]
        }
      ]
    },
    {
      // an HTML comment splits the content into separate runs
      filename: 'test.vue',
      code: `
        <template>
          <div>666</div>
        </template>

        foo
        <!-- comment -->
        bar

        <script>
          export default {}
        </script>
      `,
      errors: [
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 6,
          column: 9,
          endLine: 6,
          endColumn: 12,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <template>
          <div>666</div>
        </template>

        
        <!-- comment -->
        bar

        <script>
          export default {}
        </script>
      `
            }
          ]
        },
        {
          message:
            'Unexpected content outside of the top-level blocks. It is dropped by the compiler.',
          line: 8,
          column: 9,
          endLine: 8,
          endColumn: 12,
          suggestions: [
            {
              desc: 'Remove the content outside of the top-level blocks.',
              output: `
        <template>
          <div>666</div>
        </template>

        foo
        <!-- comment -->
        

        <script>
          export default {}
        </script>
      `
            }
          ]
        }
      ]
    }
  ]
})
