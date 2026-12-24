/**
 * @author Toru Nagashima
 * @copyright 2016 Toru Nagashima. All rights reserved.
 * See LICENSE file in root directory for full license.
 */
import rule from '../../../lib/rules/html-self-closing'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: { parser: vueEslintParser }
})

const ALL_CODE = `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`

type OptionValue = 'always' | 'never'

interface RuleOptions {
  html?: {
    normal?: OptionValue
    void?: OptionValue
    component?: OptionValue
  }
  svg?: OptionValue
  math?: OptionValue
}

const anyWith = (opts: RuleOptions) =>
  Object.assign(
    {
      svg: 'any',
      math: 'any'
    },
    opts,
    {
      html: Object.assign(
        {
          normal: 'any',
          void: 'any',
          component: 'any'
        },
        opts.html || {}
      )
    }
  )

tester.run('html-self-closing', rule as RuleModule, {
  valid: [
    // default
    '<template><div/></template>',
    '<template><img></template>',
    '<template><x-test/></template>',
    '<template><svg><path/></svg></template>',
    '<template><math><mspace/></math></template>',

    // Vue preserves whitespace in <pre>, <textarea> and <title>.
    '<template><pre> </pre></template>',
    '<template><pre>\n\n</pre></template>',
    '<template><pre><code><span>\n</span></code></pre></template>',
    '<template><pre><MyComponent> </MyComponent></pre></template>',
    '<template><textarea>\n  </textarea></template>',
    '<template><title> </title></template>',

    // Vue preserves non-breaking spaces as text, including in slot content.
    '<template><span>\u{A0}</span></template>',
    '<template><MyComponent> \u{202F} </MyComponent></template>',

    // Don't error if there are comments in their content.
    {
      code: '<template><div><!-- comment --></div></template>',
      options: [{ html: { normal: 'always' } }]
    },

    // Invalid EOF
    '<template><div a=">test</div></template>',
    '<template><div><!--test</div></template>',

    // Empty top-level tags
    '<template></template><script></script><docs></docs>',

    // https://github.com/vuejs/eslint-plugin-vue/issues/1403
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <p>
            <Address
              value=""
              onchange="await setTokenAddress(event.target.value)"/>
          </p>
        </div>
      </template>
      `
    },

    // https://github.com/vuejs/eslint-plugin-vue/issues/2190
    '<template><slot/><MyComponent><template #foo/></MyComponent></template>',
    {
      code: `
      <template>
        <div></div>
        <slot/>
        <slot name="foo"/>
        <MyComponent><template #foo/></MyComponent>
        <component :is="foo"/>
        <transition/>
        <keep-alive/>
      </template>
      `,
      options: [
        { html: { void: 'never', normal: 'never', component: 'always' } }
      ]
    },
    {
      code: `
      <template>
        <div/>
        <slot></slot>
        <slot name="foo"></slot>
        <MyComponent><template #foo></template></MyComponent>
        <component :is="foo"></component>
        <transition></transition>
        <keep-alive></keep-alive>
      </template>
      `,
      options: [{ html: { normal: 'always', component: 'never' } }]
    }

    // other cases are in `invalid` tests.
  ],
  invalid: [
    // default
    {
      code: '<template><div></div></template>',
      output: '<template><div /></template>',
      errors: [
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 1,
          column: 16,
          endLine: 1,
          endColumn: 22
        }
      ]
    },
    // HTML whitespace alone still counts as empty.
    {
      code: '<template><div> \t\n </div></template>',
      output: '<template><div /></template>',
      errors: [
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 2,
          column: 2,
          endLine: 2,
          endColumn: 8
        }
      ]
    },
    // Elements with no content at all are still reported.
    {
      code: '<template><pre></pre><textarea></textarea></template>',
      output: '<template><pre /><textarea /></template>',
      errors: [
        {
          message: 'Require self-closing on HTML elements (<pre>).',
          line: 1,
          column: 16,
          endLine: 1,
          endColumn: 22
        },
        {
          message: 'Require self-closing on HTML elements (<textarea>).',
          line: 1,
          column: 32,
          endLine: 1,
          endColumn: 43
        }
      ]
    },
    // Vue drops a newline right after <pre> and <textarea>.
    {
      code: '<template><pre>\n</pre><textarea>\r\n</textarea></template>',
      output: '<template><pre /><textarea /></template>',
      errors: [
        {
          message: 'Require self-closing on HTML elements (<pre>).',
          line: 2,
          column: 1,
          endLine: 2,
          endColumn: 7
        },
        {
          message: 'Require self-closing on HTML elements (<textarea>).',
          line: 3,
          column: 1,
          endLine: 3,
          endColumn: 12
        }
      ]
    },
    // Vue condenses whitespace in SVG <title>.
    {
      code: '<template><svg><title> </title></svg></template>',
      output: '<template><svg><title /></svg></template>',
      errors: [
        {
          message: 'Require self-closing on SVG elements (<title>).',
          line: 1,
          column: 24,
          endLine: 1,
          endColumn: 32
        }
      ]
    },
    {
      code: '<template><img/></template>',
      output: '<template><img></template>',
      errors: [
        {
          message: 'Disallow self-closing on HTML void elements (<img/>).',
          line: 1,
          column: 15,
          endLine: 1,
          endColumn: 17
        }
      ]
    },
    {
      code: '<template><x-test></x-test></template>',
      output: '<template><x-test /></template>',
      errors: [
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 1,
          column: 19,
          endLine: 1,
          endColumn: 28
        }
      ]
    },
    {
      code: `<template>
  <el-table-column prop="name" :show-overflow-tooltip=true></el-table-column>
  <span @click=toggleShowTree></span>
  <x-test v-bind=attrs></x-test>
  <x-test size=16></x-test>
  <x-test size="16"></x-test>
  <x-test size=16 ></x-test>
  <x-test :size></x-test>
  <x-test disabled></x-test>
</template>`,
      output: `<template>
  <el-table-column prop="name" :show-overflow-tooltip=true />
  <span @click=toggleShowTree />
  <x-test v-bind=attrs />
  <x-test size=16 />
  <x-test size="16" />
  <x-test size=16 />
  <x-test :size />
  <x-test disabled />
</template>`,
      errors: [
        {
          message:
            'Require self-closing on Vue.js custom components (<el-table-column>).',
          line: 2,
          column: 60,
          endLine: 2,
          endColumn: 78
        },
        {
          message: 'Require self-closing on HTML elements (<span>).',
          line: 3,
          column: 31,
          endLine: 3,
          endColumn: 38
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 4,
          column: 24,
          endLine: 4,
          endColumn: 33
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 5,
          column: 19,
          endLine: 5,
          endColumn: 28
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 6,
          column: 21,
          endLine: 6,
          endColumn: 30
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 7,
          column: 20,
          endLine: 7,
          endColumn: 29
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 8,
          column: 17,
          endLine: 8,
          endColumn: 26
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 9,
          column: 20,
          endLine: 9,
          endColumn: 29
        }
      ]
    },
    {
      code: '<template><img src=a.png></template>',
      output: '<template><img src=a.png /></template>',
      options: [{ html: { void: 'always' } }],
      errors: [
        {
          message: 'Require self-closing on HTML void elements (<img>).',
          line: 1,
          column: 11,
          endLine: 1,
          endColumn: 26
        }
      ]
    },
    {
      code: `<template>
  <div ></div>
  <div\t></div>
  <div
    class="a"
  ></div>
  <MyComponent :foo="bar"></MyComponent>
  <svg><path d="M0 0"></path></svg>
</template>`,
      output: `<template>
  <div />
  <div\t/>
  <div
    class="a"
  />
  <MyComponent :foo="bar" />
  <svg><path d="M0 0" /></svg>
</template>`,
      errors: [
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 2,
          column: 9,
          endLine: 2,
          endColumn: 15
        },
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 3,
          column: 9,
          endLine: 3,
          endColumn: 15
        },
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 6,
          column: 4,
          endLine: 6,
          endColumn: 10
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<MyComponent>).',
          line: 7,
          column: 27,
          endLine: 7,
          endColumn: 41
        },
        {
          message: 'Require self-closing on SVG elements (<path>).',
          line: 8,
          column: 23,
          endLine: 8,
          endColumn: 30
        }
      ]
    },
    {
      code: '<template><svg><path></path></svg></template>',
      output: '<template><svg><path /></svg></template>',
      errors: [
        {
          message: 'Require self-closing on SVG elements (<path>).',
          line: 1,
          column: 22,
          endLine: 1,
          endColumn: 29
        }
      ]
    },
    {
      code: '<template><math><mspace></mspace></math></template>',
      output: '<template><math><mspace /></math></template>',
      errors: [
        {
          message: 'Require self-closing on MathML elements (<mspace>).',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 34
        }
      ]
    },

    // others
    {
      code: ALL_CODE,
      output: `<template>
  <div />
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { normal: 'always' } })],
      errors: [
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 2,
          column: 8,
          endLine: 2,
          endColumn: 14
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div></div>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { normal: 'never' } })],
      errors: [
        {
          message: 'Disallow self-closing on HTML elements (<div/>).',
          line: 3,
          column: 7,
          endLine: 3,
          endColumn: 9
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img />
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { void: 'always' } })],
      errors: [
        {
          message: 'Require self-closing on HTML void elements (<img>).',
          line: 4,
          column: 3,
          endLine: 4,
          endColumn: 8
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { void: 'never' } })],
      errors: [
        {
          message: 'Disallow self-closing on HTML void elements (<img/>).',
          line: 5,
          column: 7,
          endLine: 5,
          endColumn: 9
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test />
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { component: 'always' } })],
      errors: [
        {
          message:
            'Require self-closing on Vue.js custom components (<x-test>).',
          line: 6,
          column: 11,
          endLine: 6,
          endColumn: 20
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test></x-test>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ html: { component: 'never' } })],
      errors: [
        {
          message:
            'Disallow self-closing on Vue.js custom components (<x-test/>).',
          line: 7,
          column: 10,
          endLine: 7,
          endColumn: 12
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path /></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ svg: 'always' })],
      errors: [
        {
          message: 'Require self-closing on SVG elements (<path>).',
          line: 8,
          column: 14,
          endLine: 8,
          endColumn: 21
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path></path></svg>
  <math><mspace></mspace></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ svg: 'never' })],
      errors: [
        {
          message: 'Disallow self-closing on SVG elements (<path/>).',
          line: 9,
          column: 13,
          endLine: 9,
          endColumn: 15
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace /></math>
  <math><mspace/></math>
</template>`,
      options: [anyWith({ math: 'always' })],
      errors: [
        {
          message: 'Require self-closing on MathML elements (<mspace>).',
          line: 10,
          column: 17,
          endLine: 10,
          endColumn: 26
        }
      ]
    },
    {
      code: ALL_CODE,
      output: `<template>
  <div></div>
  <div/>
  <img>
  <img/>
  <x-test></x-test>
  <x-test/>
  <svg><path></path></svg>
  <svg><path/></svg>
  <math><mspace></mspace></math>
  <math><mspace></mspace></math>
</template>`,
      options: [anyWith({ math: 'never' })],
      errors: [
        {
          message: 'Disallow self-closing on MathML elements (<mspace/>).',
          line: 11,
          column: 16,
          endLine: 11,
          endColumn: 18
        }
      ]
    },

    // https://github.com/vuejs/eslint-plugin-vue/issues/2190
    {
      code: '<template><slot></slot></template>',
      output: '<template><slot /></template>',
      errors: [
        {
          message: 'Require self-closing on Vue.js custom components (<slot>).',
          line: 1,
          column: 17,
          endLine: 1,
          endColumn: 24
        }
      ]
    },
    {
      code: `
      <template>
        <div/>
        <slot></slot>
        <MyComponent><template #foo></template></MyComponent>
      </template>
      `,
      output: `
      <template>
        <div></div>
        <slot />
        <MyComponent><template #foo /></MyComponent>
      </template>
      `,
      options: [
        { html: { void: 'never', normal: 'never', component: 'always' } }
      ],
      errors: [
        {
          message: 'Disallow self-closing on HTML elements (<div/>).',
          line: 3,
          column: 13,
          endLine: 3,
          endColumn: 15
        },
        {
          message: 'Require self-closing on Vue.js custom components (<slot>).',
          line: 4,
          column: 15,
          endLine: 4,
          endColumn: 22
        },
        {
          message:
            'Require self-closing on Vue.js custom components (<template>).',
          line: 5,
          column: 37,
          endLine: 5,
          endColumn: 48
        }
      ]
    },
    {
      code: `
      <template>
        <div></div>
        <slot/>
        <MyComponent><template #foo/></MyComponent>
      </template>
      `,
      output: `
      <template>
        <div />
        <slot></slot>
        <MyComponent><template #foo></template></MyComponent>
      </template>
      `,
      options: [{ html: { normal: 'always', component: 'never' } }],
      errors: [
        {
          message: 'Require self-closing on HTML elements (<div>).',
          line: 3,
          column: 14,
          endLine: 3,
          endColumn: 20
        },
        {
          message:
            'Disallow self-closing on Vue.js custom components (<slot/>).',
          line: 4,
          column: 14,
          endLine: 4,
          endColumn: 16
        },
        {
          message:
            'Disallow self-closing on Vue.js custom components (<template/>).',
          line: 5,
          column: 36,
          endLine: 5,
          endColumn: 38
        }
      ]
    }
  ]
})
