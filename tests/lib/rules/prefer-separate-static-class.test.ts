/**
 * @author Flo Edelmann
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/prefer-separate-static-class'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('prefer-separate-static-class', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="dynamicClass" /></template>`
    },
    {
      filename: 'test.vue',
      code: '<template><div :class="`dynamic-class-${foo}`" /></template>'
    },
    {
      filename: 'test.vue',
      code: '<template><div :class="`${foo}-dynamic-class`" /></template>'
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="'dynamic-class-' + foo" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" :class="dynamicClass" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" :class="[dynamicClass]" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" :class="{'dynamic-class': foo}" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" :class="{foo, [computedName]: true}" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div class="static-class" :class="[dynamicClass, {'dynamic-class': foo}]" /></template>`
    },
    // `.attr` and `.prop` bind to `^class` / `.class`, not to the normalized `class`
    {
      filename: 'test.vue',
      code: `<template><div :class.attr="'static-class'" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div v-bind:class.attr="'static-class'" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><MyComponent :class.attr="['static-class', dynamicClass]" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div :class.attr="{'static-class': true, foo}" /></template>`
    },
    {
      filename: 'test.vue',
      code: '<template><div :class.attr="`static-class ${foo}`" /></template>'
    },
    {
      filename: 'test.vue',
      code: `<template><div :class.prop="'static-class'" /></template>`
    },
    {
      filename: 'test.vue',
      code: `<template><div .class="'static-class'" /></template>`
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `<template><div :class.camel="'static-class'" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 30,
          endLine: 1,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div v-bind:class="'static-class'" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 30,
          endLine: 1,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="'static-class'" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 24,
          endLine: 1,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: '<template><div :class="`static-class`" /></template>',
      output: '<template><div class="static-class" /></template>',
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 24,
          endLine: 1,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: "<template><div :class=\"`form-item input ${isDisabled ? 'disabled' : ''}`\" /></template>",
      output: null,
      errors: [
        {
          message:
            'Static class "form-item input" should be in a static `class` attribute.',
          line: 1,
          column: 24,
          endLine: 1,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: '<template><div :class="`${dynamicClass} static-class`" /></template>',
      output: null,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 39,
          endLine: 1,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: '<template><div :class="`${start} static-class ${end}`" /></template>',
      output: null,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 32,
          endLine: 1,
          endColumn: 49
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class='"static-class"' /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 24,
          endLine: 1,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="['static-class']" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 39
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="{'static-class': true}" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 39
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="{foo: true}" /></template>`,
      output: `<template><div class="foo" /></template>`,
      errors: [
        {
          message:
            'Static class "foo" should be in a static `class` attribute.',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="{['static-class']: true}" /></template>`,
      output: `<template><div class="static-class" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 26,
          endLine: 1,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="['static-class', dynamicClass]" /></template>`,
      output: `<template><div class="static-class" :class="[dynamicClass]" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 39
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[dynamicClass, otherDynamicClass, 'static-class']" /></template>`,
      output: `<template><div class="static-class" :class="[dynamicClass, otherDynamicClass]" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 58,
          endLine: 1,
          endColumn: 72
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="{'static-class': true, 'dynamic-class': foo}" /></template>`,
      output: `<template><div class="static-class" :class="{'dynamic-class': foo}" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 25,
          endLine: 1,
          endColumn: 39
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[{'dynamic-class': foo, 'static-class': true}]" /></template>`,
      output: `<template><div class="static-class" :class="[{'dynamic-class': foo}]" /></template>`,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 1,
          column: 48,
          endLine: 1,
          endColumn: 62
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[dynamicClass, {staticClass: true}]" /></template>`,
      output: `<template><div class="staticClass" :class="[dynamicClass]" /></template>`,
      errors: [
        {
          message:
            'Static class "staticClass" should be in a static `class` attribute.',
          line: 1,
          column: 40,
          endLine: 1,
          endColumn: 51
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div
            class="other-class"
            other-attribute
            :class="[
              {'dynamic-class-a': foo, 'static-class': true},
              dynamicClassB,
            ]" />
        </template>
      `,
      output: `
        <template>
          <div
            class="other-class static-class"
            other-attribute
            :class="[
              {'dynamic-class-a': foo},
              dynamicClassB,
            ]" />
        </template>
      `,
      errors: [
        {
          message:
            'Static class "static-class" should be in a static `class` attribute.',
          line: 7,
          column: 40,
          endLine: 7,
          endColumn: 54
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div
            class="other-class-a other-class-b"
            other-attribute
            :class="[
              'static-class-a',
              {'static-class-b': true, 'dynamic-class-a': foo},
              dynamicClassB,
            ]" />
        </template>
      `,
      output: `
        <template>
          <div
            class="other-class-a other-class-b static-class-a"
            other-attribute
            :class="[
              {'static-class-b': true, 'dynamic-class-a': foo},
              dynamicClassB,
            ]" />
        </template>
      `,
      errors: [
        {
          message:
            'Static class "static-class-a" should be in a static `class` attribute.',
          line: 7,
          column: 15,
          endLine: 7,
          endColumn: 31
        },
        {
          message:
            'Static class "static-class-b" should be in a static `class` attribute.',
          line: 8,
          column: 16,
          endLine: 8,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[('foo'), active]" /></template>`,
      output: `<template><div class="foo" :class="[active]" /></template>`,
      errors: [
        {
          message:
            'Static class "foo" should be in a static `class` attribute.',
          line: 1,
          column: 26,
          endLine: 1,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[active, (({ foo: true }))]" /></template>`,
      output: `<template><div class="foo" :class="[active]" /></template>`,
      errors: [
        {
          message:
            'Static class "foo" should be in a static `class` attribute.',
          line: 1,
          column: 37,
          endLine: 1,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `<template><div :class="[(/* Keep this class for print */ 'print-only'), active]" /></template>`,
      output: null,
      errors: [
        {
          message:
            'Static class "print-only" should be in a static `class` attribute.',
          line: 1,
          column: 58,
          endLine: 1,
          endColumn: 70
        }
      ]
    }
  ]
})
