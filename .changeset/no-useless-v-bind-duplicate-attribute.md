---
"eslint-plugin-vue": patch
---

Fixed `vue/no-useless-v-bind` autofix creating a duplicate attribute, which Vue fails to compile, when the element already has one with the same name
