/**
 * @fileoverview disallow target="_blank" attribute without rel="noopener noreferrer"
 * @author Sosukesuzuki
 */
import rule from '../../../lib/rules/no-template-target-blank'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const ruleTester = new RuleTester({
  languageOptions: { parser: vueEslintParser, ecmaVersion: 2015 }
})

ruleTester.run('no-template-target-blank', rule, {
  valid: [
    '<template><a>link</a></template>',
    '<template><a attr>link</a></template>',
    '<template><a target>link</a></template>',
    '<template><a href="https://eslint.vuejs.org">link</a></template>',
    '<template><a :href="link">link</a></template>',
    '<template><a :href="link" target="_blank" rel="noopener noreferrer">link</a></template>',
    '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener noreferrer">link</a></template>',
    {
      code: '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener">link</a></template>',
      options: [{ allowReferrer: true }]
    },
    '<template><a href="/foo" target="_blank">link</a></template>',
    '<template><a href="/foo" target="_blank" rel="noopener noreferrer">link</a></template>',
    '<template><a href="foo/bar" target="_blank">link</a></template>',
    '<template><a href="foo/bar" target="_blank" rel="noopener noreferrer">link</a></template>',
    {
      code: '<template><a :href="link" target="_blank">link</a></template>',
      options: [{ enforceDynamicLinks: 'never' }]
    },
    '<template><a href="https://eslint.vuejs.org" target="_BLANK" rel="noopener noreferrer">link</a></template>',
    '<template><a href="/foo" target="_Blank">link</a></template>'
  ],
  invalid: [
    {
      code: '<template><a href="https://eslint.vuejs.org" target="_blank">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 46,
          endLine: 1,
          endColumn: 61,
          suggestions: [
            {
              desc: 'Add `rel="noopener noreferrer"`.',
              output:
                '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopenernoreferrer">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 46,
          endLine: 1,
          endColumn: 61,
          suggestions: [
            {
              desc: 'Change `rel` attribute value to `noopener noreferrer`.',
              output:
                '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a :href="link" target="_blank" rel=3>link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 27,
          endLine: 1,
          endColumn: 42,
          suggestions: [
            {
              desc: 'Change `rel` attribute value to `noopener noreferrer`.',
              output:
                '<template><a :href="link" target="_blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a :href="link" target="_blank">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 27,
          endLine: 1,
          endColumn: 42,
          suggestions: [
            {
              desc: 'Add `rel="noopener noreferrer"`.',
              output:
                '<template><a :href="link" target="_blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 46,
          endLine: 1,
          endColumn: 61,
          suggestions: [
            {
              desc: 'Change `rel` attribute value to `noopener noreferrer`.',
              output:
                '<template><a href="https://eslint.vuejs.org" target="_blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a href="https://eslint.vuejs.org" target="_BLANK">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 46,
          endLine: 1,
          endColumn: 61,
          suggestions: [
            {
              desc: 'Add `rel="noopener noreferrer"`.',
              output:
                '<template><a href="https://eslint.vuejs.org" target="_BLANK" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    },
    {
      code: '<template><a :href="link" target="_Blank">link</a></template>',
      errors: [
        {
          message:
            'Using target="_blank" without rel="noopener noreferrer" is a security risk.',
          line: 1,
          column: 27,
          endLine: 1,
          endColumn: 42,
          suggestions: [
            {
              desc: 'Add `rel="noopener noreferrer"`.',
              output:
                '<template><a :href="link" target="_Blank" rel="noopener noreferrer">link</a></template>'
            }
          ]
        }
      ]
    }
  ]
})
