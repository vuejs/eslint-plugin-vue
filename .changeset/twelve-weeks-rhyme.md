---
'eslint-plugin-vue': minor
---

Added an `exports` map to `package.json`. It adds the `eslint-plugin-vue/types` entry with the generated lint rule types (also resolved with `moduleResolution: node`), while deep imports of files in `dist` keep working with or without the `.js` extension, including directories like `eslint-plugin-vue/dist/utils`. Paths outside `dist` can no longer be imported.
