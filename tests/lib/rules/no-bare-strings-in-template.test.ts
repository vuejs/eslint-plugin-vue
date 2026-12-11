/**
 * @author Yosuke Ota
 */
import assert from 'node:assert'
import { ESLint, RuleTester } from '../../eslint-compat'
import pluginVue from '../../../dist'
import rule from '../../../lib/rules/no-bare-strings-in-template'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-bare-strings-in-template', rule, {
  valid: [
    `
    <template>
      <h1>{{ $t('foo.bar') }}</h1>
      <h1>{{ foo }}</h1>
      <h1 v-t="'foo.bar'"></h1>
    </template>
    `,
    `
    <template>
      <h1 v-text="'Lorem ipsum' + foo" />
      <h1 v-text="foo" />
      <h1 v-text="1" />
      <h1 v-text="true" />
      <h1 v-text />
      <h1 v-text="" />
    </template>
    `,
    `
    <template>
      <h1>#</h1>
      <div title="#" />
    </template>
    `,
    `
    <template>
      <div>(</div>
      <div>)</div>
      <div>,</div>
      <div>.</div>
      <div>&</div>
      <div>+</div>
      <div>-</div>
      <div>=</div>
      <div>*</div>
      <div>/</div>
      <div>#</div>
      <div>%</div>
      <div>!</div>
      <div>?</div>
      <div>:</div>
      <div>[</div>
      <div>]</div>
      <div>{</div>
      <div>}</div>
      <div title="<"></div>
      <div title=">"></div>
      <div>•</div>
      <div>—</div>
      <div> </div>
      <div>|</div>
      <div>&lpar;</div>
      <div>&rpar;</div>
      <div>&comma;</div>
      <div>&period;</div>
      <div>&amp;</div>
      <div>&AMP;</div>
      <div>&plus;</div>
      <div>&minus;</div>
      <div>&equals;</div>
      <div>&ast;</div>
      <div>&midast;</div>
      <div>&sol;</div>
      <div>&num;</div>
      <div>&percnt;</div>
      <div>&excl;</div>
      <div>&quest;</div>
      <div>&colon;</div>
      <div>&lsqb;</div>
      <div>&lbrack;</div>
      <div>&rsqb;</div>
      <div>&rbrack;</div>
      <div>&lcub;</div>
      <div>&lbrace;</div>
      <div>&rcub;</div>
      <div>&rbrace;</div>
      <div>&lt;</div>
      <div>&LT;</div>
      <div>&gt;</div>
      <div>&GT;</div>
      <div>&bull;</div>
      <div>&bullet;</div>
      <div>&mdash;</div>
      <div>&ndash;</div>
      <div>&nbsp;</div>
      <div>&Tab;</div>
      <div>&NewLine;</div>
      <div>&verbar;</div>
      <div>&vert;</div>
      <div>&VerticalLine;</div>

      <div>
        ( ) , . & + - = * / # % ! ? : [ ] { }   • —   | &lpar; &rpar; &comma; &period; &amp; &AMP; &plus; &minus; &equals; &ast; &midast; &sol; &num; &percnt; &excl; &quest; &colon; &lsqb; &lbrack; &rsqb; &rbrack; &lcub; &lbrace; &rcub; &rbrace; &lt; &LT; &gt; &GT; &bull; &bullet; &mdash; &ndash; &nbsp; &Tab; &NewLine; &verbar; &vert; &VerticalLine;
      </div>

      <div
        title="( ) , . & + - = * / # % ! ? : [ ] { } < > • —   | &lpar; &rpar; &comma; &period; &amp; &AMP; &plus; &minus; &equals; &ast; &midast; &sol; &num; &percnt; &excl; &quest; &colon; &lsqb; &lbrack; &rsqb; &rbrack; &lcub; &lbrace; &rcub; &rbrace; &lt; &LT; &gt; &GT; &bull; &bullet; &mdash; &ndash; &nbsp; &Tab; &NewLine; &verbar; &vert; &VerticalLine;"
      />
    </template>
    `,
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/2681
      code: `
      <template>
        <h1> foo </h1>
        <h1> foo_bar </h1>
      </template>
      `,
      options: [{ allowlist: ['foo', 'foo_bar'] }]
    },
    {
      code: `
      <template>
        <h1>@@</h1>
      </template>
      `,
      options: [{ allowlist: ['@@'] }]
    },
    // regex
    {
      code: `
      <template>
        <h1>123 321</h1>
      </template>
      `,
      options: [{ allowlist: [String.raw`/\d+/g`] }]
    },
    {
      code: `
      <template>
        <h1>$foo</h1>
        <h1>$bar</h1>
      </template>
      `,
      options: [{ allowlist: [String.raw`/\$\w+/`] }]
    },
    {
      code: `
      <template>
        <h1>foo123foo</h1>
      </template>
      `,
      options: [{ allowlist: [String.raw`/\d+/`, 'foo'] }]
    }
  ],
  invalid: [
    ...['\r', '\u{2028}', '\u{2029}'].flatMap((whitespace) => [
      {
        code: `<template><div>${whitespace}word</div></template>`,
        errors: [
          {
            messageId: 'unexpected',
            line: 1,
            column: 17,
            endLine: 1,
            endColumn: 21
          }
        ]
      },
      {
        code: `<template>${whitespace}<div>word</div></template>`,
        errors: [
          {
            messageId: 'unexpected',
            line: 1,
            column: 17,
            endLine: 1,
            endColumn: 21
          }
        ]
      },
      {
        code: `<template>${whitespace}<div>\n\t${whitespace}word\n</div></template>`,
        errors: [
          {
            messageId: 'unexpected',
            line: 2,
            column: 3,
            endLine: 3,
            endColumn: 1
          }
        ]
      }
    ]),
    {
      code: '<template>\n  <div>\n\n    test\n  </div>\n</template>',
      errors: [
        {
          messageId: 'unexpected',
          line: 4,
          column: 5,
          endLine: 5,
          endColumn: 3
        }
      ]
    },
    {
      code: '<template><div>\r\n\tfoo &amp; bar\r\n</div></template>',
      errors: [
        {
          messageId: 'unexpected',
          line: 2,
          column: 2,
          endLine: 3,
          endColumn: 1
        }
      ]
    },
    {
      code: '<template><div> &NewLine;test</div></template>',
      errors: [
        {
          messageId: 'unexpected',
          line: 1,
          column: 17,
          endLine: 1,
          endColumn: 30
        }
      ]
    },
    {
      code: `
      <template>
        <h1>Lorem ipsum</h1>
        <div
          title="Lorem ipsum"
          aria-label="Lorem ipsum"
          aria-placeholder="Lorem ipsum"
          aria-roledescription="Lorem ipsum"
          aria-valuetext="Lorem ipsum"
        />
        <img alt="Lorem ipsum">
        <input placeholder="Lorem ipsum">
        <h1 v-text="'Lorem ipsum'" />
        <h1 v-text="\`Lorem ipsum\`" />
      </template>
      `,
      errors: [
        {
          message: 'Unexpected non-translated string used.',
          line: 3,
          column: 13,
          endLine: 3,
          endColumn: 24
        },
        {
          message: 'Unexpected non-translated string used in `title`.',
          line: 5,
          column: 17,
          endLine: 5,
          endColumn: 30
        },
        {
          message: 'Unexpected non-translated string used in `aria-label`.',
          line: 6,
          column: 22,
          endLine: 6,
          endColumn: 35
        },
        {
          message:
            'Unexpected non-translated string used in `aria-placeholder`.',
          line: 7,
          column: 28,
          endLine: 7,
          endColumn: 41
        },
        {
          message:
            'Unexpected non-translated string used in `aria-roledescription`.',
          line: 8,
          column: 32,
          endLine: 8,
          endColumn: 45
        },
        {
          message: 'Unexpected non-translated string used in `aria-valuetext`.',
          line: 9,
          column: 26,
          endLine: 9,
          endColumn: 39
        },
        {
          message: 'Unexpected non-translated string used in `alt`.',
          line: 11,
          column: 18,
          endLine: 11,
          endColumn: 31
        },
        {
          message: 'Unexpected non-translated string used in `placeholder`.',
          line: 12,
          column: 28,
          endLine: 12,
          endColumn: 41
        },
        {
          message: 'Unexpected non-translated string used in `v-text`.',
          line: 13,
          column: 20,
          endLine: 13,
          endColumn: 35
        },
        {
          message: 'Unexpected non-translated string used in `v-text`.',
          line: 14,
          column: 20,
          endLine: 14,
          endColumn: 35
        }
      ]
    },
    {
      code: `
      <template>
        <h1>Lorem</h1>
        <h1>Lorem ipsum</h1>
        <h1>ipsum</h1>
      </template>
      `,
      options: [{ allowlist: ['Lorem'] }],
      errors: [
        {
          message: 'Unexpected non-translated string used.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 24
        },
        {
          message: 'Unexpected non-translated string used.',
          line: 5,
          column: 13,
          endLine: 5,
          endColumn: 18
        }
      ]
    },
    {
      code: `
      <template>
        <h1>foo</h1>
        <h1>foo_bar</h1>
      </template>
      `,
      options: [{ allowlist: ['foo'] }],
      errors: [
        {
          message: 'Unexpected non-translated string used.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 20
        }
      ]
    },
    {
      code: `
      <template>
        <h1 foo="Lorem ipsum" />
        <h1 bar="Lorem ipsum" />
        <h2 foo="Lorem ipsum" />
        <h2 bar="Lorem ipsum" />
        <div foo="Lorem ipsum" />
        <div bar="Lorem ipsum" />
      </template>
      `,
      options: [{ attributes: { '/^h\\d$/': ['foo'], h1: ['bar'] } }],
      errors: [
        {
          message: 'Unexpected non-translated string used in `foo`.',
          line: 3,
          column: 17,
          endLine: 3,
          endColumn: 30
        },
        {
          message: 'Unexpected non-translated string used in `bar`.',
          line: 4,
          column: 17,
          endLine: 4,
          endColumn: 30
        },
        {
          message: 'Unexpected non-translated string used in `foo`.',
          line: 5,
          column: 17,
          endLine: 5,
          endColumn: 30
        }
      ]
    },
    {
      code: `
      <template>
        <h1 v-foo="'Lorem ipsum'" />
        <h1 v-bar="'Lorem ipsum'" />
      </template>
      `,
      options: [{ directives: ['v-foo'] }],
      errors: [
        {
          message: 'Unexpected non-translated string used in `v-foo`.',
          line: 3,
          column: 19,
          endLine: 3,
          endColumn: 34
        }
      ]
    },
    {
      code: `
      <template>
        <h1>123, foo is invalid, 321</h1>
      </template>
      `,
      options: [{ allowlist: [String.raw`/^\d+$/g`] }],
      errors: [
        {
          message: 'Unexpected non-translated string used.',
          line: 3,
          column: 13,
          endLine: 3,
          endColumn: 37
        }
      ]
    },
    {
      code: `
      <template>
        <h1>foo123bar</h1>
      </template>
      `,
      options: [{ allowlist: [String.raw`/\d+/`, 'foo'] }],
      errors: [
        {
          message: 'Unexpected non-translated string used.',
          line: 3,
          column: 13,
          endLine: 3,
          endColumn: 22
        }
      ]
    }
  ]
})

describe('no-bare-strings-in-template with comment directives', () => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [
      ...pluginVue.configs['flat/base'],
      { rules: { 'vue/no-bare-strings-in-template': 'error' } }
    ]
  })

  for (const [name, whitespace] of [
    ['CR', '\r'],
    ['line separator', '\u{2028}'],
    ['paragraph separator', '\u{2029}'],
    ['LF', '\n'],
    ['CRLF', '\r\n']
  ]) {
    it(`keeps block-disabled text suppressed after ${name}`, async () => {
      const code = `<template><!-- eslint-disable vue/no-bare-strings-in-template --><div>${whitespace}word</div></template>`
      const [result] = await eslint.lintText(code, { filePath: 'test.vue' })

      assert.deepStrictEqual(result.messages, [])
    })
  }

  it('suppresses indented text on the same line', async () => {
    const code = `<template>
  <div>
    test  <!-- eslint-disable-line vue/no-bare-strings-in-template -->
    <div>test</div>  <!-- eslint-disable-line vue/no-bare-strings-in-template -->
  </div>
</template>`
    const [result] = await eslint.lintText(code, { filePath: 'test.vue' })

    assert.deepStrictEqual(result.messages, [])
  })

  it('suppresses indented text on the next line', async () => {
    const code = `<template>
  <div>
    <!-- eslint-disable-next-line vue/no-bare-strings-in-template -->
    test
  </div>
</template>`
    const [result] = await eslint.lintText(code, { filePath: 'test.vue' })

    assert.deepStrictEqual(result.messages, [])
  })

  it('does not suppress text after a same-line directive', async () => {
    const code = `<template>
  <div> <!-- eslint-disable-line vue/no-bare-strings-in-template -->
    test
  </div>
</template>`
    const [result] = await eslint.lintText(code, { filePath: 'test.vue' })

    assert.strictEqual(result.messages.length, 1)
    assert.strictEqual(
      result.messages[0].ruleId,
      'vue/no-bare-strings-in-template'
    )
    assert.strictEqual(result.messages[0].line, 3)
    assert.strictEqual(result.messages[0].column, 5)
  })
})
