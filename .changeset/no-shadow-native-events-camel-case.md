---
"eslint-plugin-vue": patch
---

Fixed `vue/no-shadow-native-events` to no longer report camelCase emit names like `dragStart` that don't collide with native events
