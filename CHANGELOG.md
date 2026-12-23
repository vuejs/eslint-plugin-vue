# eslint-plugin-vue

## 10.14.0

### Added rules

- Added new [`vue/no-dollar-el`](https://eslint.vuejs.org/rules/no-dollar-el.html) rule ([#3175](https://github.com/vuejs/eslint-plugin-vue/pull/3175))

### Dependency changes

- Added an `exports` map to `package.json`. It adds the `eslint-plugin-vue/types` entry with the generated lint rule types (also resolved with `moduleResolution: node`), while deep imports of files in `dist` keep working with or without the `.js` extension, including directories like `eslint-plugin-vue/dist/utils`. ⚠️ Paths outside `dist` can no longer be imported. ([#3252](https://github.com/vuejs/eslint-plugin-vue/pull/3252))
- Fixed `eslint-plugin-vue/dist/utils/index.js` so that its utils (e.g. `defineTemplateBodyVisitor`) can be used without `.default` again, as with `eslint-plugin-vue/lib/utils/index.js` before v10.7.0 ([#3250](https://github.com/vuejs/eslint-plugin-vue/pull/3250))
- Added an ES module entry point, so `import pluginVue from 'eslint-plugin-vue'` now loads an ES module, while `require('eslint-plugin-vue')` keeps returning the plugin object as before; both share the same plugin instance ([#3295](https://github.com/vuejs/eslint-plugin-vue/pull/3295))
- Updated the [`vue-eslint-parser`](https://github.com/vuejs/vue-eslint-parser) peer dependency from `^10.4.2` to `^10.5.1`, see [vue-eslint-parser release notes](https://github.com/vuejs/vue-eslint-parser/releases) ([#3293](https://github.com/vuejs/eslint-plugin-vue/pull/3293))

### Improved TSX support

- Fixed [`vue/require-explicit-slots`](https://eslint.vuejs.org/rules/require-explicit-slots.html) not reporting in `<script lang="tsx">` blocks ([#3325](https://github.com/vuejs/eslint-plugin-vue/pull/3325))
- Fixed [`vue/require-typed-object-prop`](https://eslint.vuejs.org/rules/require-typed-object-prop.html) not reporting in `<script lang="tsx">` blocks and in `.tsx` files ([#3316](https://github.com/vuejs/eslint-plugin-vue/pull/3316))
- Fixed [`vue/require-typed-ref`](https://eslint.vuejs.org/rules/require-typed-ref.html) not reporting in `<script lang="tsx">` blocks and in `.tsx` files ([#3323](https://github.com/vuejs/eslint-plugin-vue/pull/3323))

### HTML case sensitivity fixes

- Fixed [`vue/html-button-has-type`](https://eslint.vuejs.org/rules/html-button-has-type.html) to accept `type` values case-insensitively (e.g. `type="Submit"`) ([#3312](https://github.com/vuejs/eslint-plugin-vue/pull/3312))
- Fixed [`vue/no-shadow-native-events`](https://eslint.vuejs.org/rules/no-shadow-native-events.html) to no longer report camelCase emit names like `dragStart` that don't collide with native events ([#3305](https://github.com/vuejs/eslint-plugin-vue/pull/3305))
- Fixed [`vue/no-template-target-blank`](https://eslint.vuejs.org/rules/no-template-target-blank.html) to detect `target="_blank"` case-insensitively (e.g. `target="_BLANK"`) ([#3311](https://github.com/vuejs/eslint-plugin-vue/pull/3311))

### Other rule fixes

- Fixed [`vue/attribute-hyphenation`](https://eslint.vuejs.org/rules/attribute-hyphenation.html) to ignore bindings with the `.prop` or `.attr` modifier, whose names Vue 3 uses as is ([#3303](https://github.com/vuejs/eslint-plugin-vue/pull/3303))
- Fixed [`vue/block-tag-newline`](https://eslint.vuejs.org/rules/block-tag-newline.html) reporting the wrong message for line breaks before closing tags ([#3324](https://github.com/vuejs/eslint-plugin-vue/pull/3324))
- Fixed [`vue/html-self-closing`](https://eslint.vuejs.org/rules/html-self-closing.html) removing non-breaking spaces from element and slot content when autofixing ([#3320](https://github.com/vuejs/eslint-plugin-vue/pull/3320))
- Fixed [`vue/prefer-true-attribute-shorthand`](https://eslint.vuejs.org/rules/prefer-true-attribute-shorthand.html) to avoid suggesting shorthand that drops binding modifiers ([#3322](https://github.com/vuejs/eslint-plugin-vue/pull/3322))
- Fixed [`vue/no-child-content`](https://eslint.vuejs.org/rules/no-child-content.html) crashing with "Fix objects must not be overlapped in a report" when a child element contains an HTML comment ([#3306](https://github.com/vuejs/eslint-plugin-vue/pull/3306))
- Fixed [`vue/no-template-shadow`](https://eslint.vuejs.org/rules/no-template-shadow.html) to no longer report variables that shadow type-only declarations in `<script setup>` ([#3314](https://github.com/vuejs/eslint-plugin-vue/pull/3314))
- Fixed [`vue/no-unused-refs`](https://eslint.vuejs.org/rules/no-unused-refs.html) false positives when refs are accessed via nested destructuring (e.g. `const { $refs: { foo } } = this`) ([#3313](https://github.com/vuejs/eslint-plugin-vue/pull/3313))
- Fixed [`vue/no-unused-refs`](https://eslint.vuejs.org/rules/no-unused-refs.html) to recognize `useTemplateRef` imported from `vue` under an alias or through a namespace import ([#3296](https://github.com/vuejs/eslint-plugin-vue/pull/3296))
- Fixed [`vue/no-useless-v-bind`](https://eslint.vuejs.org/rules/no-useless-v-bind.html) to preserve dynamic arguments when the bound value is a string literal ([#3321](https://github.com/vuejs/eslint-plugin-vue/pull/3321))
- Fixed [`vue/v-on-handler-style`](https://eslint.vuejs.org/rules/v-on-handler-style.html) to no longer report async inline functions when inline handlers are preferred, as their autofix produced invalid code with `await` ([#3317](https://github.com/vuejs/eslint-plugin-vue/pull/3317))
- Fixed [`vue/valid-next-tick`](https://eslint.vuejs.org/rules/valid-next-tick.html) false positives and broken autofixes on properties, object keys and class members named like the `nextTick` imported from `vue` ([#3304](https://github.com/vuejs/eslint-plugin-vue/pull/3304))

## 10.13.0

### New rules

- Added new [`vue/no-deprecated-html-elements`](https://eslint.vuejs.org/rules/no-deprecated-html-elements.html) rule ([#3215](https://github.com/vuejs/eslint-plugin-vue/pull/3215))

### New rule options

- Added `ignoreConflictingNames` option to [`vue/match-component-import-name`](https://eslint.vuejs.org/rules/match-component-import-name.html) ([#3218](https://github.com/vuejs/eslint-plugin-vue/pull/3218))
- Added `ignoreComments` option to [`vue/multiline-html-element-content-newline`](https://eslint.vuejs.org/rules/multiline-html-element-content-newline.html) and [`vue/singleline-html-element-content-newline`](https://eslint.vuejs.org/rules/singleline-html-element-content-newline.html) ([#3228](https://github.com/vuejs/eslint-plugin-vue/pull/3228))
- Added `betweenConditionalTags` option to [`vue/padding-line-between-tags`](https://eslint.vuejs.org/rules/padding-line-between-tags.html) ([#3256](https://github.com/vuejs/eslint-plugin-vue/pull/3256))
- Added `checkScriptSetup` option to [`vue/require-name-property`](https://eslint.vuejs.org/rules/require-name-property.html) to also require a `name` in `<script setup>` components ([#3149](https://github.com/vuejs/eslint-plugin-vue/pull/3149))
- Added `["inline", "inline-function"]` option to [`vue/v-on-handler-style`](https://eslint.vuejs.org/rules/v-on-handler-style.html) ([#3234](https://github.com/vuejs/eslint-plugin-vue/pull/3234))

### Other rule changes/fixes (may result in more lint warnings)

- Fixed [`vue/comment-directive`](https://eslint.vuejs.org/rules/comment-directive.html) so that `<!-- eslint-enable -->` re-enables rules disabled by `<!-- eslint-disable rule -->`, and `<!-- eslint-enable rule -->` re-enables that rule after `<!-- eslint-disable -->`, as ESLint does ([#3231](https://github.com/vuejs/eslint-plugin-vue/pull/3231))
- Extended [`vue/define-props-declaration`](https://eslint.vuejs.org/rules/define-props-declaration.html) to enforce the declaration style of `defineModel` ([#3281](https://github.com/vuejs/eslint-plugin-vue/pull/3281))
- Changed [`vue/no-boolean-default`](https://eslint.vuejs.org/rules/no-boolean-default.html) and [`vue/require-default-prop`](https://eslint.vuejs.org/rules/require-default-prop.html) to match Vue's [Boolean Casting](https://vuejs.org/guide/components/props.html#boolean-casting) behavior (treat multi-type props that include `Boolean` as boolean props) ([#3214](https://github.com/vuejs/eslint-plugin-vue/pull/3214))
- Fixed [`vue/no-template-shadow`](https://eslint.vuejs.org/rules/no-template-shadow.html) false negatives for template variables that shadow `inject` properties ([#3267](https://github.com/vuejs/eslint-plugin-vue/pull/3267))
- Fixed [`vue/no-ref-as-operand`](https://eslint.vuejs.org/rules/no-ref-as-operand.html) false negatives for refs on the right side of a logical expression whose result is used as an operand, e.g. `if (a && ref)` ([#3148](https://github.com/vuejs/eslint-plugin-vue/pull/3148))
- Fixed [`vue/no-unused-components`](https://eslint.vuejs.org/rules/no-unused-components.html) to match registered names the same way Vue resolves components, so e.g. a `myComponent` registration used only as `<MyComponent>` (which Vue cannot resolve) is now reported ([#3248](https://github.com/vuejs/eslint-plugin-vue/pull/3248))
- Added support for static template literals in [`vue/component-options-name-casing`](https://eslint.vuejs.org/rules/component-options-name-casing.html), [`vue/multi-word-component-names`](https://eslint.vuejs.org/rules/multi-word-component-names.html), [`vue/no-bare-strings-in-template`](https://eslint.vuejs.org/rules/no-bare-strings-in-template.html), [`vue/no-dupe-keys`](https://eslint.vuejs.org/rules/no-dupe-keys.html), [`vue/no-duplicate-class-names`](https://eslint.vuejs.org/rules/no-duplicate-class-names.html), [`vue/no-restricted-component-names`](https://eslint.vuejs.org/rules/no-restricted-component-names.html), [`vue/no-undef-components`](https://eslint.vuejs.org/rules/no-undef-components.html), and [`vue/no-unused-components`](https://eslint.vuejs.org/rules/no-unused-components.html). ([#3226](https://github.com/vuejs/eslint-plugin-vue/pull/3226))

### Other changes

- Improved grammar and wording in some rule messages ([#3258](https://github.com/vuejs/eslint-plugin-vue/pull/3258))
- Updated the [`vue-eslint-parser`](https://github.com/vuejs/vue-eslint-parser) peer dependency from `^10.3.0` to `^10.4.2`, see [vue-eslint-parser release notes](https://github.com/vuejs/vue-eslint-parser/releases) ([#3249](https://github.com/vuejs/eslint-plugin-vue/pull/3249))
- Added support for [ESLint Stylistic](https://eslint.style/) v6, see [its release notes](https://github.com/eslint-stylistic/eslint-stylistic/releases/tag/v6.0.0). Since ESLint Stylistic v6 changed the default option of `dot-location` to `"property"`, [`vue/dot-location`](https://eslint.vuejs.org/rules/dot-location.html) also defaults to `"property"` when ESLint Stylistic v6 is installed. ([#3264](https://github.com/vuejs/eslint-plugin-vue/pull/3264))

## 10.12.1

### Patch Changes

- Changed [`vue/html-self-closing`](https://eslint.vuejs.org/rules/html-self-closing.html) autofix to always add a space before `/>`, which also stops it from breaking elements whose last attribute has an unquoted value ([#3159](https://github.com/vuejs/eslint-plugin-vue/pull/3159))
- Changed [`vue/v-on-handler-style`](https://eslint.vuejs.org/rules/v-on-handler-style.html) to suggest instead of autofix when it can't tell how many parameters the handler takes ([#3227](https://github.com/vuejs/eslint-plugin-vue/pull/3227))
- Fixed [`vue/component-name-in-template-casing`](https://eslint.vuejs.org/rules/component-name-in-template-casing.html) to check and autofix only the part before the dot of namespaced components such as `<Form.Input>` ([#3207](https://github.com/vuejs/eslint-plugin-vue/pull/3207))
- Fixed [`vue/no-deprecated-slot-attribute`](https://eslint.vuejs.org/rules/no-deprecated-slot-attribute.html) to apply the `ignore` and `ignoreParents` options to `v-bind:slot` ([#3211](https://github.com/vuejs/eslint-plugin-vue/pull/3211))
- Fixed [`vue/no-undef-components`](https://eslint.vuejs.org/rules/no-undef-components.html) reporting a `<script setup>` component that references itself by the name set with `defineOptions({ name })` ([#3206](https://github.com/vuejs/eslint-plugin-vue/pull/3206))
- Fixed [`vue/no-undef-properties`](https://eslint.vuejs.org/rules/no-undef-properties.html) false positives for properties from Vuex/Pinia `map*` helpers that are used before the helper call (e.g. in `watch` or `created`) ([#3217](https://github.com/vuejs/eslint-plugin-vue/pull/3217))
- Fixed [`vue/no-unused-properties`](https://eslint.vuejs.org/rules/no-unused-properties.html) false positives when the props object is passed to a function that is imported or otherwise not declared in the same file ([#3223](https://github.com/vuejs/eslint-plugin-vue/pull/3223))
- Fixed [`vue/no-useless-mustaches`](https://eslint.vuejs.org/rules/no-useless-mustaches.html) autofix changing the rendered text when the result would start a new mustache interpolation (`{{ '{{' }}`) or join the surrounding text into a different character reference (`{{ '&' }}copy;`) ([#3193](https://github.com/vuejs/eslint-plugin-vue/pull/3193))
- Fixed [`vue/prefer-separate-static-class`](https://eslint.vuejs.org/rules/prefer-separate-static-class.html) to ignore `:class` bindings with the `.attr` or `.prop` modifier ([#3219](https://github.com/vuejs/eslint-plugin-vue/pull/3219))
- Fixed [`vue/require-explicit-emits`](https://eslint.vuejs.org/rules/require-explicit-emits.html) rule false positives for `update:<model>` events declared by `defineModel()` ([#3232](https://github.com/vuejs/eslint-plugin-vue/pull/3232))
- Fixed [`vue/require-explicit-slots`](https://eslint.vuejs.org/rules/require-explicit-slots.html) crashing when the `slots` option uses a type assertion other than `SlotsType<...>`, such as `slots: {} as any` ([#3195](https://github.com/vuejs/eslint-plugin-vue/pull/3195))

## 10.12.0

### New rules

- Added new [`vue/no-content-outside-block`](https://eslint.vuejs.org/rules/no-content-outside-block.html) rule ([#3119](https://github.com/vuejs/eslint-plugin-vue/pull/3119))
- Added new [`vue/no-define-model-default`](https://eslint.vuejs.org/rules/no-define-model-default.html) rule ([#3146](https://github.com/vuejs/eslint-plugin-vue/pull/3146))
- Added new [`vue/no-props-shadow`](https://eslint.vuejs.org/rules/no-props-shadow.html) rule ([#3118](https://github.com/vuejs/eslint-plugin-vue/pull/3118))

### New rule options

- Added `required` option to [`vue/block-lang`](https://eslint.vuejs.org/rules/block-lang.html) to report components that omit a required block entirely ([#3125](https://github.com/vuejs/eslint-plugin-vue/pull/3125))
- Added `ignoreMixins` option to [`vue/require-explicit-emits`](https://eslint.vuejs.org/rules/require-explicit-emits.html) rule ([#3141](https://github.com/vuejs/eslint-plugin-vue/pull/3141))

### Fixed false negatives (may result in more lint issues)

- Added support for refs detected by type information, such as refs returned from composables, to [`vue/no-ref-as-operand`](https://eslint.vuejs.org/rules/no-ref-as-operand.html) rule ([#3144](https://github.com/vuejs/eslint-plugin-vue/pull/3144))
- Fixed [`vue/no-dupe-keys`](https://eslint.vuejs.org/rules/no-dupe-keys.html) not reporting `defineModel()` names that collide with a prop, another model, or a `<script setup>` variable ([#3163](https://github.com/vuejs/eslint-plugin-vue/pull/3163))
- Fixed [`vue/no-dupe-keys`](https://eslint.vuejs.org/rules/no-dupe-keys.html) not reporting `<script setup>` variables that shadow a prop while aliasing a different one, such as `const foo = toRef(props, 'bar')` ([#3124](https://github.com/vuejs/eslint-plugin-vue/pull/3124))
- Fixed [`vue/no-multi-spaces`](https://eslint.vuejs.org/rules/no-multi-spaces.html) not reporting multiple spaces in the tags of some top-level blocks, e.g. `<script   setup>` ([#3162](https://github.com/vuejs/eslint-plugin-vue/pull/3162))
- Fixed [`vue/no-ref-as-operand`](https://eslint.vuejs.org/rules/no-ref-as-operand.html) and [`vue/no-ref-object-reactivity-loss`](https://eslint.vuejs.org/rules/no-ref-object-reactivity-loss.html) to also check refs created with `useTemplateRef()` ([#3154](https://github.com/vuejs/eslint-plugin-vue/pull/3154))
- Fixed [`vue/no-unused-properties`](https://eslint.vuejs.org/rules/no-unused-properties.html) not reporting unused non-props properties in components that use `$props` as a whole (e.g. `v-bind="$props"`) ([#3161](https://github.com/vuejs/eslint-plugin-vue/pull/3161))
- Fixed [`vue/padding-lines-in-component-definition`](https://eslint.vuejs.org/rules/padding-lines-in-component-definition.html) to check every pair of adjacent properties, not only the first, when `withinOption` or `withinEach` is not set ([#3155](https://github.com/vuejs/eslint-plugin-vue/pull/3155))
- Fixed [`vue/require-default-prop`](https://eslint.vuejs.org/rules/require-default-prop.html), [`vue/no-boolean-default`](https://eslint.vuejs.org/rules/no-boolean-default.html), [`vue/no-required-prop-with-default`](https://eslint.vuejs.org/rules/no-required-prop-with-default.html) and [`vue/require-valid-default-prop`](https://eslint.vuejs.org/rules/require-valid-default-prop.html) not handling defaults that are passed to `withDefaults()` by reference or spread instead of an inline object literal ([#3114](https://github.com/vuejs/eslint-plugin-vue/pull/3114))

### Fixed false positives (may result in fewer lint issues)

- Changed [`vue/singleline-html-element-content-newline`](https://eslint.vuejs.org/rules/singleline-html-element-content-newline.html) and [`vue/multiline-html-element-content-newline`](https://eslint.vuejs.org/rules/multiline-html-element-content-newline.html) rules to ignore `router-link` and `nuxt-link` elements by default ([#3165](https://github.com/vuejs/eslint-plugin-vue/pull/3165))
- Fixed [`vue/no-undef-properties`](https://eslint.vuejs.org/rules/no-undef-properties.html) false positives for properties returned via `...toRefs(reactive({ ... }))` from `setup()` ([#3134](https://github.com/vuejs/eslint-plugin-vue/pull/3134))
- Fixed [`vue/require-typed-ref`](https://eslint.vuejs.org/rules/require-typed-ref.html) false positives when an explicit type annotation already applies to the `ref()` call ([#3123](https://github.com/vuejs/eslint-plugin-vue/pull/3123))
- Fixed [`vue/v-if-else-key`](https://eslint.vuejs.org/rules/v-if-else-key.html) false positive for components with a bound `:key` ([#3150](https://github.com/vuejs/eslint-plugin-vue/pull/3150))

### Other changes

- Removed Reactivity Transform support from [`vue/no-ref-object-reactivity-loss`](https://eslint.vuejs.org/rules/no-ref-object-reactivity-loss.html), since the Reactivity Transform proposal was dropped from Vue ([#3126](https://github.com/vuejs/eslint-plugin-vue/pull/3126))
- Changed [`vue/html-self-closing`](https://eslint.vuejs.org/rules/html-self-closing.html) to treat Vue's special `<slot>` and `<template>` elements as components (`html.component` option) instead of normal HTML elements ([#3164](https://github.com/vuejs/eslint-plugin-vue/pull/3164))
- Changed [`vue/attributes-order`](https://eslint.vuejs.org/rules/attributes-order.html) rule to provide a suggestion instead of an autofix when the fix would move a binding across `v-bind="object"` ([#3145](https://github.com/vuejs/eslint-plugin-vue/pull/3145))
- Improved performance of [`vue/no-reserved-component-names`](https://eslint.vuejs.org/rules/no-reserved-component-names.html) by no longer rebuilding its reserved name sets for every file ([#3147](https://github.com/vuejs/eslint-plugin-vue/pull/3147))

## 10.11.1

### Patch Changes

- Fixed [`vue/no-ref-object-reactivity-loss`](https://eslint.vuejs.org/rules/no-ref-object-reactivity-loss.html) false negatives for values gotten in an immediately invoked function expression (IIFE) ([#3115](https://github.com/vuejs/eslint-plugin-vue/pull/3115))
- Fixed [`vue/no-unused-properties`](https://eslint.vuejs.org/rules/no-unused-properties.html) false positive for props explicitly typed as `never` ([#3113](https://github.com/vuejs/eslint-plugin-vue/pull/3113))
- Fixed [`vue/require-default-prop`](https://eslint.vuejs.org/rules/require-default-prop.html) to no longer require a default value for `defineModel` ([#3138](https://github.com/vuejs/eslint-plugin-vue/pull/3138))

## 10.11.0

### Minor Changes

- Added `defineModel` support to [`vue/require-default-prop`](https://eslint.vuejs.org/rules/require-default-prop.html) and [`vue/require-valid-default-prop`](https://eslint.vuejs.org/rules/require-valid-default-prop.html) rules ([#3032](https://github.com/vuejs/eslint-plugin-vue/pull/3032))
- Added support for SFCs using `@nuxtjs/composition-api`, which is now treated the same as `vue` or `@vue/composition-api` ([#3100](https://github.com/vuejs/eslint-plugin-vue/pull/3100))
- Added new [`vue/no-shadow-native-events`](https://eslint.vuejs.org/rules/no-shadow-native-events.html) rule ([#2558](https://github.com/vuejs/eslint-plugin-vue/pull/2558))

### Patch Changes

- Fixed [`vue/use-v-on-exact`](https://eslint.vuejs.org/rules/use-v-on-exact.html) to avoid reporting `@keydown.stop` when paired with an exact key-specific listener ([#3082](https://github.com/vuejs/eslint-plugin-vue/pull/3082))
- Specified explicit `items` policies for array rule option schemas ([#3112](https://github.com/vuejs/eslint-plugin-vue/pull/3112))
- Updated resources (HTML elements) ([#3132](https://github.com/vuejs/eslint-plugin-vue/pull/3132) and [#3133](https://github.com/vuejs/eslint-plugin-vue/pull/3133))

## 10.10.0

### Minor Changes

- Added support for template literals to [`vue/prefer-separate-static-class`](https://eslint.vuejs.org/rules/prefer-separate-static-class.html) ([#3097](https://github.com/vuejs/eslint-plugin-vue/pull/3097))
- Added `allowLineSeparatedGroups` option to [`vue/sort-keys`](https://eslint.vuejs.org/rules/sort-keys.html) rule ([#3084](https://github.com/vuejs/eslint-plugin-vue/pull/3084))

### Patch Changes

- Updated `@eslint-community/eslint-utils`, `semver` and `xml-name-validator` dependencies ([#3094](https://github.com/vuejs/eslint-plugin-vue/pull/3094))

## 10.9.2

### Patch Changes

- Fixed [`vue/custom-event-name-casing`](https://eslint.vuejs.org/rules/custom-event-name-casing.html) to check segments of colon-separated event names like `update:foo-bar` ([#3079](https://github.com/vuejs/eslint-plugin-vue/pull/3079))
- Fixed [`vue/one-component-per-file`](https://eslint.vuejs.org/rules/one-component-per-file.html) to not report functions not imported from Vue ([#3063](https://github.com/vuejs/eslint-plugin-vue/pull/3063))
- Fixed [`vue/prefer-import-from-vue`](https://eslint.vuejs.org/rules/prefer-import-from-vue.html) to not report imports/exports of names that are not re-exported by `vue` ([#3081](https://github.com/vuejs/eslint-plugin-vue/pull/3081))
- Fixed [`vue/return-in-computed-property`](https://eslint.vuejs.org/rules/return-in-computed-property.html) and [`vue/require-render-return`](https://eslint.vuejs.org/rules/require-render-return.html) to not report exhaustive switch statements when TypeScript type information is available ([#3067](https://github.com/vuejs/eslint-plugin-vue/pull/3067))

## 10.9.1

### Patch Changes

- Updated peer dependency version for [`vue-eslint-parser`](https://github.com/vuejs/vue-eslint-parser) to fix parsing errors in Vue SFCs ([#3075](https://github.com/vuejs/eslint-plugin-vue/pull/3075))

## 10.9.0

### Minor Changes

- Added `"inject"` to `groups` option in [`vue/no-unused-properties`](https://eslint.vuejs.org/rules/no-unused-properties.html) rule ([#3052](https://github.com/vuejs/eslint-plugin-vue/pull/3052))
- Added new `ignores` option to [`vue/no-literals-in-template`](https://eslint.vuejs.org/rules/no-literals-in-template.html) rule ([#3072](https://github.com/vuejs/eslint-plugin-vue/pull/3072))
- Added support for `:single-line`/`:multi-line` pseudo-classes in [`vue/padding-line-between-tags`](https://eslint.vuejs.org/rules/padding-line-between-tags.html) ([#3025](https://github.com/vuejs/eslint-plugin-vue/pull/3025))
- Added new [`vue/prefer-v-model`](https://eslint.vuejs.org/rules/prefer-v-model.html) rule ([#3062](https://github.com/vuejs/eslint-plugin-vue/pull/3062))
- Added new [`vue/prefer-single-event-payload`](https://eslint.vuejs.org/rules/prefer-single-event-payload.html) rule ([#3058](https://github.com/vuejs/eslint-plugin-vue/pull/3058))

### Patch Changes

- Added error end positions for [`vue/no-irregular-whitespace`](https://eslint.vuejs.org/rules/no-irregular-whitespace.html) ([#3065](https://github.com/vuejs/eslint-plugin-vue/pull/3065))
- Improved error positions in [`vue/max-len`](https://eslint.vuejs.org/rules/max-len.html) ([#3066](https://github.com/vuejs/eslint-plugin-vue/pull/3066))
- Improved performance in [`vue/no-child-content`](https://eslint.vuejs.org/rules/no-child-content.html) rule ([#3068](https://github.com/vuejs/eslint-plugin-vue/pull/3068))
- Migrated configs to TypeScript ([#3002](https://github.com/vuejs/eslint-plugin-vue/pull/3002))
- Updated resources: add `Attrs` and `AllowedAttrs` type definitions ([#3059](https://github.com/vuejs/eslint-plugin-vue/pull/3059))
- Updated resources: `geolocation` HTML element and `ClassValue` and `InputAutoCompleteAttribute` Vue 3 export ([#3040](https://github.com/vuejs/eslint-plugin-vue/pull/3040))

## 10.8.0

### Minor Changes

- Added [ESLint v10](https://eslint.org/blog/2026/02/eslint-v10.0.0-released/) as an allowed peer dependency (needs [`eslint-parser-vue` v10.3.0](https://github.com/vuejs/vue-eslint-parser/releases/tag/v10.3.0)) ([#2962](https://github.com/vuejs/eslint-plugin-vue/pull/2962))
- Added more `Promise` functions to [`vue/no-async-in-computed-properties`](https://eslint.vuejs.org/rules/no-async-in-computed-properties.html) ([#3020](https://github.com/vuejs/eslint-plugin-vue/pull/3020))
- Added `ignoreVBindObject` option to [`vue/attributes-order`](https://eslint.vuejs.org/rules/attributes-order.html) ([#3012](https://github.com/vuejs/eslint-plugin-vue/pull/3012))
- Added `allowEmptyAlias` option to [`vue/valid-v-for`](https://eslint.vuejs.org/rules/valid-v-for.html) ([#3011](https://github.com/vuejs/eslint-plugin-vue/pull/3011))
- Added new `destructure: "only-when-assigned"` option to [`vue/define-props-destructuring`](https://eslint.vuejs.org/rules/define-props-destructuring.html) and changed default value from `destructure: "always"` to `destructure: "only-when-assigned"` ([#3009](https://github.com/vuejs/eslint-plugin-vue/pull/3009))

### Patch Changes

- Fixed [`vue/no-unused-vars`](https://eslint.vuejs.org/rules/no-unused-vars.html) to detect components passed as slot props ([#3008](https://github.com/vuejs/eslint-plugin-vue/pull/3008))

## 10.7.0

### Minor Changes

- Added [new `-error` config variants](https://eslint.vuejs.org/user-guide/#bundle-configurations-eslint-config-js), with all rules' severity set to `error`: `strongly-recommended-error`, `recommended-error`, `vue2-strongly-recommended-error`, `vue2-recommended-error` (along with their flat config equivalents) ([#2796](https://github.com/vuejs/eslint-plugin-vue/pull/2796))
- Added new [`vue/no-literals-in-template`](https://eslint.vuejs.org/rules/no-literals-in-template.html) rule ([#3000](https://github.com/vuejs/eslint-plugin-vue/pull/3000))
- Added new [`vue/no-undef-directives`](https://eslint.vuejs.org/rules/no-undef-directives.html) rule ([#2990](https://github.com/vuejs/eslint-plugin-vue/pull/2990))
- Added new `ignoreEOLComments` option to [`vue/no-multi-spaces`](https://eslint.vuejs.org/rules/no-multi-spaces.html) rule ([#2989](https://github.com/vuejs/eslint-plugin-vue/pull/2989))
- Changed [`vue/no-negated-v-if-condition`](https://eslint.vuejs.org/rules/no-negated-v-if-condition.html) suggestion to autofix ([#2984](https://github.com/vuejs/eslint-plugin-vue/pull/2984))
- Added TypeScript support for eslint-plugin-vue development ([#2916](https://github.com/vuejs/eslint-plugin-vue/pull/2916))

### Patch Changes

- Fixed false positives in [`vue/define-props-destructuring`](https://eslint.vuejs.org/rules/define-props-destructuring.html) rule when imported types are passed to `defineProps` ([#2995](https://github.com/vuejs/eslint-plugin-vue/pull/2995))
- Updated Vue 3 export names resources: added `DirectiveModifiers` ([#2996](https://github.com/vuejs/eslint-plugin-vue/pull/2996))
- Updated Vue 3 export names resources: added `nodeOps` and `patchProp` ([#2986](https://github.com/vuejs/eslint-plugin-vue/pull/2986))

## 10.6.2

### Patch Changes

- Fixed false positives in non-intersecting conditions in [`vue/no-duplicate-class-names`](https://eslint.vuejs.org/rules/no-duplicate-class-names.html) and correctly detect duplicates in combining expressions ([#2980](https://github.com/vuejs/eslint-plugin-vue/pull/2980))
- Fixed false positives for `TSImportType` in [`vue/script-indent`](https://eslint.vuejs.org/rules/script-indent.html) rule ([#2969](https://github.com/vuejs/eslint-plugin-vue/pull/2969))
- Improved performance and type safety in [`vue/prefer-use-template-ref`](https://eslint.vuejs.org/rules/prefer-use-template-ref.html) ([#2982](https://github.com/vuejs/eslint-plugin-vue/pull/2982))

## 10.6.1

### Patch Changes

- Fixed false positives for comments outside `<template>` in [`vue/no-multiple-template-root`](https://eslint.vuejs.org/rules/no-multiple-template-root.html) rule ([#2964](https://github.com/vuejs/eslint-plugin-vue/pull/2964))

## 10.6.0

### Minor Changes

- Updated [`vue/no-import-compiler-macros`](https://eslint.vuejs.org/rules/no-import-compiler-macros.html) to clarify that macros are not allowed outside `<script setup>` ([#2938](https://github.com/vuejs/eslint-plugin-vue/pull/2938))
- Added new [`vue/no-duplicate-class-names`](https://eslint.vuejs.org/rules/no-duplicate-class-names.html) rule ([#2934](https://github.com/vuejs/eslint-plugin-vue/pull/2934))

### Patch Changes

- Fixed [`vue/no-v-html`](https://eslint.vuejs.org/rules/no-v-html.html) rule to allow ignoring call expressions ([#2950](https://github.com/vuejs/eslint-plugin-vue/pull/2950))
- Improved [`vue/define-macros-order`](https://eslint.vuejs.org/rules/define-macros-order.html) error messages to distinguish between macro placement and ordering issues ([#2953](https://github.com/vuejs/eslint-plugin-vue/pull/2953))
- Updated dependency [postcss-selector-parser](https://github.com/postcss/postcss-selector-parser) to v7.1.0 ([#2947](https://github.com/vuejs/eslint-plugin-vue/pull/2947))

## 10.5.1

### Patch Changes

- Fixed [`vue/no-negated-v-if-condition`](https://eslint.vuejs.org/rules/no-negated-v-if-condition.html) rule to swap entire elements ([#2941](https://github.com/vuejs/eslint-plugin-vue/pull/2941))

## 10.5.0

### Minor Changes

- Added `ignoredObjectNames` option to [`vue/no-async-in-computed-properties`](https://eslint.vuejs.org/rules/no-async-in-computed-properties.html) ([#2927](https://github.com/vuejs/eslint-plugin-vue/pull/2927))
- Added `ignorePattern` option to [`vue/no-v-html`](https://eslint.vuejs.org/rules/no-v-html.html) ([#2857](https://github.com/vuejs/eslint-plugin-vue/pull/2857))
- Added `sortLineLength` option to [`vue/attributes-order`](https://eslint.vuejs.org/rules/attributes-order.html) ([#2759](https://github.com/vuejs/eslint-plugin-vue/pull/2759))
- Changed [`vue/component-name-in-template-casing`](https://eslint.vuejs.org/rules/component-name-in-template-casing.html) `globals` option to support regex patterns ([#2928](https://github.com/vuejs/eslint-plugin-vue/pull/2928))
- Changed [`vue/valid-define-options`](https://eslint.vuejs.org/rules/valid-define-options.html) to allow local literal constant references ([#2920](https://github.com/vuejs/eslint-plugin-vue/pull/2920))
- Changed [`vue/no-mutating-props`](https://eslint.vuejs.org/rules/no-mutating-props.html) and [`vue/no-side-effects-in-computed-properties`](https://eslint.vuejs.org/rules/no-side-effects-in-computed-properties.html) rules to detect `Object.assign` mutations ([#2929](https://github.com/vuejs/eslint-plugin-vue/pull/2929))
- Added [`@stylistic/eslint-plugin`](https://eslint.style/) as optional peer dependency ([#2884](https://github.com/vuejs/eslint-plugin-vue/pull/2884))

### Patch Changes

- Changed [`vue/define-macros-order`](https://eslint.vuejs.org/rules/define-macros-order.html) to ignore enum declarations and `declare` statements ([#2918](https://github.com/vuejs/eslint-plugin-vue/pull/2918))

## 10.4.0

### Minor Changes

- Added `ignoreParents` option to [`vue/no-deprecated-slot-attribute`](https://eslint.vuejs.org/rules/no-deprecated-slot-attribute.html) ([#2784](https://github.com/vuejs/eslint-plugin-vue/pull/2784))
- Added new [`vue/no-negated-v-if-condition`](https://eslint.vuejs.org/rules/no-negated-v-if-condition.html) rule ([#2794](https://github.com/vuejs/eslint-plugin-vue/pull/2794))
- Added new [`vue/no-negated-condition`](https://eslint.vuejs.org/rules/no-negated-condition.html) rule ([#2795](https://github.com/vuejs/eslint-plugin-vue/pull/2795))

### Patch Changes

- Resolved TypeScript compatibility issues introduced by [eslint-typegen](https://github.com/antfu/eslint-typegen) ([#2790](https://github.com/vuejs/eslint-plugin-vue/pull/2790))
- Fixed inconsistent quotes in [`vue/block-lang`](https://eslint.vuejs.org/rules/block-lang.html) error messages ([#2805](https://github.com/vuejs/eslint-plugin-vue/pull/2805))

## 10.3.0

### Minor Changes

- Added [`@typescript-eslint/parser`](https://typescript-eslint.io/packages/parser) as an optional peer dependency ([#2775](https://github.com/vuejs/eslint-plugin-vue/pull/2775))
- Add TypeScript IntelliSense support via [eslint-typegen](https://github.com/antfu/eslint-typegen) ([#2770](https://github.com/vuejs/eslint-plugin-vue/pull/2770))
- [`vue/no-deprecated-slot-attribute`](https://eslint.vuejs.org/rules/no-deprecated-slot-attribute.html) `ignore` option now supports regex patterns ([#2773](https://github.com/vuejs/eslint-plugin-vue/pull/2773))

### Patch Changes

- Fixed false negatives when using typescript-eslint v8 in [`vue/script-indent`](https://eslint.vuejs.org/rules/script-indent.html) rule ([#2775](https://github.com/vuejs/eslint-plugin-vue/pull/2775))
- Update resources ([#2752](https://github.com/vuejs/eslint-plugin-vue/pull/2752))
- [`vue/no-restricted-html-elements`](https://eslint.vuejs.org/rules/no-restricted-html-elements.html) now also checks SVG and MathML elements ([#2755](https://github.com/vuejs/eslint-plugin-vue/pull/2755))

## 10.2.0

### Minor Changes

- [vue/no-restricted-html-elements](https://eslint.vuejs.org/rules/no-restricted-html-elements.html) now accepts multiple elements in each entry. ([#2750](https://github.com/vuejs/eslint-plugin-vue/pull/2750))

### Patch Changes

- Updates resources ([#2747](https://github.com/vuejs/eslint-plugin-vue/pull/2747))
