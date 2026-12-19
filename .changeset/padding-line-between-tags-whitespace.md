---
'eslint-plugin-vue': patch
---

Fixed `vue/padding-line-between-tags` autofix changing the rendered whitespace when the tags are separated only by spaces on the same line (`<b>Name:</b> <span>`) or the first tag is directly followed by text (`<b>Note</b>: see`)
