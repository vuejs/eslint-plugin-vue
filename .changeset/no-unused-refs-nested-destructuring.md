---
'eslint-plugin-vue': patch
---

Fixed false positives in `vue/no-unused-refs` when refs are accessed via nested destructuring (e.g. `const { $refs: { foo } } = this`)
