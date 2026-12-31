/**
 * @fileoverview enforce ordering of classes
 * @author Maciej Chmurski
 */
import rule from '../../../lib/rules/static-class-names-order'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: { parser: vueEslintParser, ecmaVersion: 2015 }
})
tester.run('static-class-names-order', rule, {
  valid: [
    {
      filename: 'no-classes.vue',
      code: '<template><div></div></template>'
    },
    {
      filename: 'one-class.vue',
      code: '<template><div class="a"></div></template>'
    },
    {
      filename: 'single-space.vue',
      code: '<template><div class="a b c"></div></template>'
    },
    {
      filename: 'multiple-spaces.vue',
      code: '<template><div class="a       b       c"></div></template>'
    },
    {
      filename: 'tabs.vue',
      code: '<template><div class="a  b  c"></div></template>'
    }
  ],

  invalid: [
    {
      filename: 'two-classes.vue',
      code: '<template><div class="b a"></div></template>',
      output: '<template><div class="a b"></div></template>',
      errors: [
        {
          message: 'Classes should be ordered alphabetically.',
          line: 1,
          column: 16,
          endLine: 1,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'three-classes.vue',
      code: `<template>
          <div class="c b a">
          </div>
        </template>`,
      output: `<template>
          <div class="a b c">
          </div>
        </template>`,
      errors: [
        {
          message: 'Classes should be ordered alphabetically.',
          line: 2,
          column: 16,
          endLine: 2,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'single-quotes.vue',
      code: `<template><div class='c "b" a'></div></template>`,
      output: `<template><div class='"b" a c'></div></template>`,
      errors: [
        {
          message: 'Classes should be ordered alphabetically.',
          line: 1,
          column: 16,
          endLine: 1,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'html-entities.vue',
      code: '<template><div class="c b-[&quot;x&quot;] a"></div></template>',
      output: '<template><div class="a b-[&quot;x&quot;] c"></div></template>',
      errors: [
        {
          message: 'Classes should be ordered alphabetically.',
          line: 1,
          column: 16,
          endLine: 1,
          endColumn: 45
        }
      ]
    }
  ]
})
