/**
 * @author neferqiqi
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-required-prop-with-default'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('no-required-prop-with-default', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          type TestPropType = {
            name?: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name?
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            get name(): string
            set name(a: string)
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'name': 'World',
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            get name(): void
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'name': 'World',
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          const [name] = 'test'

          interface TestPropType {
            [name]: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              [name]: 'World'
            }
          );
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          props: {
            name: {
              required: false,
              default: 'Hello'
            }
          }
        }
        </script>
      `
    },
    // ignore array prop
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          props: ['name']
        }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script setup>
          const props = defineProps({
            name: {
              required: false,
              default: 'Hello'
            }
          })
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string
          }
          const {name="World"} = defineProps<TestPropType>();
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          const {name="World"} = defineProps<{
            name?: string
          }>();
        </script>
      `,
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      }
    },
    {
      filename: 'test.vue',
      code: `
        <script setup>
          const {name='Hello'} = defineProps({
            name: {
              required: false
            }
          })
        </script>
      `
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name: string
            age?: number
          }
          const defaults = { name: "World" }
          const props = withDefaults(defineProps<TestPropType>(), defaults);
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string
            age?: number
          }
          const defaults = { name: "World" }
          const props = withDefaults(defineProps<TestPropType>(), defaults);
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name: string | number
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string | number
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            'na::me': string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'na::me': "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            'na::me'?: string
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'na::me': "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "na::me" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 29
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          import nameType from 'name.ts';
          interface TestPropType {
            name: nameType
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          import nameType from 'name.ts';
          interface TestPropType {
            name?: nameType
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 5,
          column: 13,
          endLine: 5,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 17
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 17
        }
      ]
    },
    {
      filename: 'test.vue',
      code: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            'na\"me2'
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'na\"me2': "World",
            }
          );
        </script>
      `,
      output: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            'na\"me2'?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'na\"me2': "World",
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "na"me2" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            foo(): void
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              foo() {console.log(123)},
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            foo?(): void
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              foo() {console.log(123)},
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "foo" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            readonly name
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: 'World',
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            readonly name?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              name: 'World',
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 26
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            readonly 'name'
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'name': 'World',
            }
          );
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            readonly 'name'?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'name': 'World',
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            readonly 'a'
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              '\u0061': 'World',
            }
          );
        </script>
      `,
      output: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            readonly 'a'?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              '\u0061': 'World',
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "a" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            readonly '\u0061'
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'a': 'World',
            }
          );
        </script>
      `,
      output: String.raw`
        <script setup lang="ts">
          interface TestPropType {
            readonly '\u0061'?
            age?: number
          }
          const props = withDefaults(
            defineProps<TestPropType>(),
            {
              'a': 'World',
            }
          );
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "a" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          props: {
            name: {
              required: true,
              default: 'Hello'
            }
          }
        }
        </script>
      `,
      output: `
        <script>
        export default {
          props: {
            name: {
              required: false,
              default: 'Hello'
            }
          }
        }
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 5,
          column: 13,
          endLine: 8,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          props: {
            'name': {
              required: true,
              default: 'Hello'
            }
          }
        }
        </script>
      `,
      output: `
        <script>
        export default {
          props: {
            'name': {
              required: false,
              default: 'Hello'
            }
          }
        }
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 5,
          column: 13,
          endLine: 8,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            'name': {
              required: true,
              default: 'Hello'
            }
          }
        })
        </script>
      `,
      output: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            'name': {
              required: false,
              default: 'Hello'
            }
          }
        })
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 6,
          column: 13,
          endLine: 9,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            name: {
              required: true,
              default: 'Hello'
            }
          }
        })
        </script>
      `,
      output: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            name: {
              required: false,
              default: 'Hello'
            }
          }
        })
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 6,
          column: 13,
          endLine: 9,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            name: {
              required: true,
              default: 'Hello'
            }
          }
        })
        </script>
      `,
      output: null,
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 6,
          column: 13,
          endLine: 9,
          endColumn: 14,
          suggestions: [
            {
              desc: 'Change this prop to be optional.',
              output: `
        <script>
        import { defineComponent } from 'vue'
        export default defineComponent({
          props: {
            name: {
              required: false,
              default: 'Hello'
            }
          }
        })
        </script>
      `
            }
          ]
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup>
          const props = defineProps({
            name: {
              required: true,
              default: 'Hello'
            }
          })
        </script>
      `,
      output: `
        <script setup>
          const props = defineProps({
            name: {
              required: false,
              default: 'Hello'
            }
          })
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 7,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          interface TestPropType {
            name: string
          }
          const {name="World"} = defineProps<TestPropType>();
        </script>
      `,
      output: `
        <script setup lang="ts">
          interface TestPropType {
            name?: string
          }
          const {name="World"} = defineProps<TestPropType>();
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          const {name="World"} = defineProps<{
            name: string
          }>();
        </script>
      `,
      output: `
        <script setup lang="ts">
          const {name="World"} = defineProps<{
            name?: string
          }>();
        </script>
      `,
      options: [{ autofix: true }],
      languageOptions: {
        parserOptions: {
          parser: require.resolve('@typescript-eslint/parser')
        }
      },
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
          const {name="World"} = defineProps({
            name: {
              required: true,
            }
          });
        </script>
      `,
      output: `
        <script setup lang="ts">
          const {name="World"} = defineProps({
            name: {
              required: false,
            }
          });
        </script>
      `,
      options: [{ autofix: true }],
      errors: [
        {
          message: 'Prop "name" should be optional.',
          line: 4,
          column: 13,
          endLine: 6,
          endColumn: 14
        }
      ]
    }
  ]
})
