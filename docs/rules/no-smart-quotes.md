---
pageClass: rule-details
sidebarDepth: 0
title: vue/no-smart-quotes
description: disallow the use of smart quotes in `<template>`
---

# vue/no-smart-quotes

> disallow the use of smart quotes in `<template>`

- :exclamation: <badge text="This rule has not been released yet." vertical="middle" type="error"> _**This rule has not been released yet.**_ </badge>
- :wrench: The `--fix` option on the [command line](https://eslint.org/docs/user-guide/command-line-interface#fix-problems) can automatically fix some of the problems reported by this rule.

## :book: Rule Details

This rule disallows smart (curly) quote characters (`‘`, `’`, `“`, `”`) in `<template>` text, attribute values, string literals, and template literals, and replaces them with straight quotes (`'`, `"`).

<eslint-code-block fix :rules="{'vue/no-smart-quotes': ['error']}">

```vue
<template>
  <!-- ✓ GOOD -->
  <p title="It's fine">Hello "world"</p>
  <div>{{ t("It's a straight apostrophe!") }}</div>

  <!-- ✗ BAD -->
  <p title="It’s bad">Hello “world”</p>
  <div>{{ t('It’s a smart apostrophe!') }}</div>
</template>
```

</eslint-code-block>

## :wrench: Options

Nothing.

## :couple: Related Rules

- [vue/html-quotes](./html-quotes.md)

## :mag: Implementation

- [Rule source](https://github.com/vuejs/eslint-plugin-vue/blob/master/lib/rules/no-smart-quotes.ts)
- [Test source](https://github.com/vuejs/eslint-plugin-vue/blob/master/tests/lib/rules/no-smart-quotes.test.ts)
