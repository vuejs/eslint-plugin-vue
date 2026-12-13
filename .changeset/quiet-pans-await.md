---
"eslint-plugin-vue": patch
---

Fixed `vue/v-on-handler-style` to no longer report async inline functions when inline handlers are preferred, as their autofix produced invalid code with `await`
