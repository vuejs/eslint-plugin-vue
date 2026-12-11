/**
 * @fileoverview Prevents boolean defaults from being set
 * @author Hiroki Osame
 */
import rule from '../../../lib/rules/no-boolean-default'
import { RuleTester } from '../../eslint-compat'
import vueEslintParser from 'vue-eslint-parser'

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2018,
    sourceType: 'module'
  }
})
ruleTester.run('no-boolean-default', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: Boolean
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: Boolean
          }
        }
      `,
      options: ['no-default']
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: Boolean
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
        const props = {};
        export default {
          props: {
            ...props,
            enabled: Boolean
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        const props = {};
        export default {
          props: {
            ...props,
            enabled: Boolean
          }
        }
      `,
      options: ['no-default']
    },
    {
      filename: 'test.vue',
      code: `
        const props = {};
        export default {
          props: {
            ...props,
            enabled: Boolean
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              type: Boolean,
              ...data
            }
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              type: Boolean,
              ...data
            }
          }
        }
      `,
      options: ['no-default']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              type: Boolean,
              ...data
            }
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: false,
              ...data
            }
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: data
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: data
          }
        }
      `,
      options: ['no-default']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: data
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              ...data
            }
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              ...data
            }
          }
        }
      `,
      options: ['no-default']
    },
    {
      filename: 'test.vue',
      code: `
        const data = {};
        export default {
          props: {
            enabled: {
              ...data
            }
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps({
        foo: {
          type:Boolean
        }
      })
      </script>
      `,
      languageOptions: { parser: vueEslintParser }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps({
        foo: {
          type:Boolean,
          default: false
        }
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: { parser: vueEslintParser }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean
      }
      withDefaults(defineProps<Props>(), {
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: string
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = false} = defineProps({foo: Boolean})
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser
      }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: [Boolean, String],
            other: {
              type: [Boolean, String]
            }
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Boolean, String],
              default: false
            }
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = false} = defineProps({foo: [Boolean, String]})
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser
      }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            transition: {
              type: [Boolean, String],
              default: 'fade'
            }
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            transition: {
              type: [Boolean, String],
              default: 'fade'
            }
          }
        }
      `,
      options: ['default-false']
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
        foo: 'fade'
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
        foo: 'fade'
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: undefined
            }
          }
        }
      `,
      options: ['default-false', { allowUndefined: true }]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: undefined
            }
          }
        }
      `,
      options: ['no-default', { allowUndefined: true }]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo?: boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: undefined
      })
      </script>
      `,
      options: ['default-false', { allowUndefined: true }],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = undefined} = defineProps({foo: Boolean})
      </script>
      `,
      options: ['no-default', { allowUndefined: true }],
      languageOptions: {
        parser: vueEslintParser
      }
    },
    {
      // props with multiple types only check boolean defaults,
      // so `allowUndefined` is not needed
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Boolean, String],
              default: undefined
            }
          }
        }
      `
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Boolean, String],
              default: undefined
            }
          }
        }
      `,
      options: ['default-false']
    }
  ],

  invalid: [
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: true,
            }
          }
        }
      `,
      options: ['default-false'],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: null,
            }
          }
        }
      `,
      options: ['default-false'],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: false,
            }
          }
        }
      `,
      options: ['no-default'],
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: true,
            }
          }
        }
      `,
      options: ['no-default'],
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps({
        foo: {
          type:Boolean,
          default: false
        }
      })
      </script>
      `,
      languageOptions: { parser: vueEslintParser },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 20,
          endLine: 6,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps({
        foo: {
          type:Boolean,
          default: true
        }
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: { parser: vueEslintParser },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 20,
          endLine: 6,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean
      }
      const defaults = { foo: false }
      withDefaults(defineProps<Props>(), defaults)
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 31,
          endLine: 6,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: true
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 18
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = false} = defineProps({foo: Boolean})
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = true} = defineProps({foo: Boolean})
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Boolean, String],
              default: false,
            }
          }
        }
      `,
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Boolean, String],
              default: true,
            }
          }
        }
      `,
      options: ['default-false'],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: boolean | string
      }
      withDefaults(defineProps<Props>(), {
        foo: true
      })
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 18
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = false} = defineProps({foo: [Boolean, String]})
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = true} = defineProps({foo: [Boolean, String]})
      </script>
      `,
      options: ['default-false'],
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [Number, Boolean],
              default: false,
            }
          }
        }
      `,
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: number | boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: [String, Boolean],
              default: false,
            }
          }
        }
      `,
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: string | boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: false
      })
      </script>
      `,
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 19
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        const DEFAULT_OPEN = true
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: DEFAULT_OPEN
            }
          }
        }
      `,
      options: ['default-false', { allowUndefined: true }],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 7,
          column: 24,
          endLine: 7,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: undefined
            }
          }
        }
      `,
      options: ['default-false'],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo?: boolean
      }
      withDefaults(defineProps<Props>(), {
        foo: undefined
      })
      </script>
      `,
      options: ['no-default'],
      languageOptions: {
        parser: vueEslintParser,
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 7,
          column: 14,
          endLine: 7,
          endColumn: 23
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = undefined} = defineProps({foo: Boolean})
      </script>
      `,
      options: ['default-false', { allowUndefined: false }],
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        export default {
          props: {
            enabled: {
              type: Boolean,
              default: true
            }
          }
        }
      `,
      options: ['default-false', { allowUndefined: true }],
      errors: [
        {
          message: 'Boolean prop should only be defaulted to false.',
          line: 6,
          column: 24,
          endLine: 6,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script setup>
      const {foo = false} = defineProps({foo: Boolean})
      </script>
      `,
      options: ['no-default', { allowUndefined: true }],
      languageOptions: {
        parser: vueEslintParser
      },
      errors: [
        {
          message:
            'Boolean prop should not set a default (Vue defaults it to false).',
          line: 3,
          column: 20,
          endLine: 3,
          endColumn: 25
        }
      ]
    }
  ]
})
