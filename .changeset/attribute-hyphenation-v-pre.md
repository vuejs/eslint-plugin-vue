---
'eslint-plugin-vue': patch
---

Fixed `vue/attribute-hyphenation` to ignore attributes of elements with `v-pre` and of their children, which Vue renders as written
