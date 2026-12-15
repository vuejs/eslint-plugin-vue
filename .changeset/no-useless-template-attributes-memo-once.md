---
"eslint-plugin-vue": patch
---

Fixed false positives in `vue/no-useless-template-attributes` for `v-memo` and `v-once` on `<template>` tags where Vue 3 applies them.
