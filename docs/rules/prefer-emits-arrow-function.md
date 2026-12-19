---
pageClass: rule-details
sidebarDepth: 0
title: vue/prefer-emits-arrow-function
description: enforce using arrow functions for emits validators
---

# vue/prefer-emits-arrow-function

> enforce using arrow functions for emits validators

- :exclamation: <badge text="This rule has not been released yet." vertical="middle" type="error"> _**This rule has not been released yet.**_ </badge>
- :wrench: The `--fix` option on the [command line](https://eslint.org/docs/user-guide/command-line-interface#fix-problems) can automatically fix some of the problems reported by this rule.
- :bulb: Some problems reported by this rule are manually fixable by editor [suggestions](https://eslint.org/docs/developer-guide/working-with-rules#providing-suggestions).

## :book: Rule Details

This rule enforces that validators in the `emits` option are written as arrow functions.

Because of a TypeScript limitation, a validator written as a regular function or method without an explicit `this` parameter can prevent the types of the `emits` option from being inferred. For example, the `emit` function passed to `setup()` then accepts any event name. Arrow functions don't have this problem. Regular functions and methods with an explicit `this: undefined` parameter work as well, which lets you keep the method shorthand (e.g. to stay compatible with the [object-shorthand] rule).

<eslint-code-block fix :rules="{'vue/prefer-emits-arrow-function': ['error']}">

```vue
<script>
export default {
  emits: {
    /* ✓ GOOD */
    foo: () => true,
    bar: (payload) => typeof payload === 'string',

    /* ✗ BAD */
    baz() {
      return true
    },
    qux: function (payload) {
      return typeof payload === 'string'
    }
  }
}
</script>
```

</eslint-code-block>

<eslint-code-block fix :rules="{'vue/prefer-emits-arrow-function': ['error']}">

```vue
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  emits: {
    /* ✓ GOOD */
    foo: (payload: string): boolean => payload.length > 0,
    bar(this: undefined, payload: string): boolean {
      return payload.length > 0
    },

    /* ✗ BAD */
    baz(payload: string): boolean {
      return payload.length > 0
    }
  }
})
</script>
```

</eslint-code-block>

In JavaScript, the rule converts reported validators to arrow functions automatically. In TypeScript, it instead offers two suggestions: convert the validator to an arrow function, or add an explicit `this: undefined` parameter.

Validators that use `this`, `arguments`, `super` or `new.target`, generators and named function expressions are reported without being converted, since turning them into arrow functions could change their behavior.

## :wrench: Options

Nothing.

## :couple: Related Rules

- [vue/require-emit-validator](./require-emit-validator.md)
- [vue/return-in-emits-validator](./return-in-emits-validator.md)
- [object-shorthand]

[object-shorthand]: https://eslint.org/docs/latest/rules/object-shorthand

## :books: Further Reading

- [Guide - Typing Component Emits](https://vuejs.org/guide/typescript/options-api.html#typing-component-emits)
- [vuejs/core#5343](https://github.com/vuejs/core/issues/5343)

## :mag: Implementation

- [Rule source](https://github.com/vuejs/eslint-plugin-vue/blob/master/lib/rules/prefer-emits-arrow-function.ts)
- [Test source](https://github.com/vuejs/eslint-plugin-vue/blob/master/tests/lib/rules/prefer-emits-arrow-function.test.ts)
