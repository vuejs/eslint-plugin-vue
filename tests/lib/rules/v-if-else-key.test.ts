/**
 * @author Felipe Melendez
 * See LICENSE file in root directory for full license.
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/v-if-else-key'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

tester.run('v-if-else-key', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <CustomComponent v-if="some-condition" key="key1" />
            <CustomComponent v-else key="key2" />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
    <div>
      <CustomComponent v-if="some-condition" />
      <CustomComponent />
    </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <div v-if="some-condition" >
              <CustomComponent />
            </div>
            <CustomComponent v-else />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <slot v-if="some-condition" />
            <slot v-else />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <div v-if="someCondition" />
            <div v-else-if="otherCondition" />
            <div v-else />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <div v-if="foo" />
            <span v-else />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <div>
              <ComponentA v-if="foo" /> 
              <ComponentB v-else-if="bar" /> 
            </div>
            <div>
              <div>
                <ComponentA v-if="foo" />
                <ComponentB v-else-if="baz" /> 
              </div>
              <div>
                <ComponentA v-if="foo" />
                <ComponentB v-else-if="baz" />
              </div>
            </div>
            <div>
              <ComponentA v-if="foo" />
              <ComponentB v-else /> 
            </div>
            <div>
              <div v-if="foo" />
              <ComponentB v-else />
            </div>
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA,
            ComponentB
          }
        }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <div>
              <CustomComponent v-if="foo" />
              <div v-else />
            </div>
      
            <CustomComponent v-if="bar" />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <tile>
            <template v-if="state === 'foo'">
                <ComponentA>…</ComponentA>
                <ComponentB>…</ComponentB>
            </template>
            <ComponentA v-else-if="state === 'bar'" key="a">…</ComponentA>
            <ComponentA v-else-if="state === 'bar'" key="b">…</ComponentA>
          </tile>
        </template>
        <script>
        export default {
            components: {
                ComponentA,
                ComponentB
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <CustomComponent v-if="some-condition" :key="key1" />
            <CustomComponent v-else-if="other-condition" v-bind:key="key2" />
            <CustomComponent v-else key="key3" />
          </div>
        </template>
        <script>
        export default {
            components: {
                CustomComponent
            }
        }
        </script>
        `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" key="shared" />
            <DetailsCard v-else key="fallback" />
            <SummaryCard v-if="other" key="shared" />
            <DetailsCard v-else key="fallback" />
          </div>
          <div>
            <SummaryCard v-if="missing" />
            <DetailsCard v-else />
          </div>
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" :key="String(id)" />
            <DetailsCard v-else :key="String(otherId)" />
          </div>
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="first" key="shared" />
            <DetailsCard v-if="second" key="other" />
            <FallbackCard v-else key="shared" />
          </div>
        </template>
      `
    },
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <OuterComponent v-if="showOuterComponent">
              <InnerComponent v-if="showInnerComponent1" />
              <InnerComponent v-else />
            </OuterComponent>
            <OuterComponent v-else>
              <InnerComponent :key="key1" />
              <InnerComponent :key="key2" />
            </OuterComponent>
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <OuterComponent key="outer-component-1" v-if="showOuterComponent">
              <InnerComponent key="inner-component-1" v-if="showInnerComponent1" />
              <InnerComponent key="inner-component-2" v-else />
            </OuterComponent>
            <OuterComponent key="outer-component-2" v-else>
              <InnerComponent :key="key1" />
              <InnerComponent :key="key2" />
            </OuterComponent>
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'OuterComponent' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 55
        },
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 60
        },
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 6,
          column: 15,
          endLine: 6,
          endColumn: 40
        },
        {
          message:
            "Conditionally rendered repeated component 'OuterComponent' expected to have a 'key' attribute.",
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <OuterComponent v-if="showOuterComponent">
              <InnerComponent v-if="showInnerComponent1">
                <DifferentScopeComponent />
              </InnerComponent>
              <InnerComponent v-else />
            </OuterComponent>
            <OuterComponent v-else>
              <InnerComponent />
              <InnerComponent />
            </OuterComponent>
            <DifferentScopeComponent />
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <OuterComponent key="outer-component-1" v-if="showOuterComponent">
              <InnerComponent key="inner-component-1" v-if="showInnerComponent1">
                <DifferentScopeComponent />
              </InnerComponent>
              <InnerComponent key="inner-component-2" v-else />
            </OuterComponent>
            <OuterComponent key="outer-component-2" v-else>
              <InnerComponent />
              <InnerComponent />
            </OuterComponent>
            <DifferentScopeComponent />
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'OuterComponent' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 55
        },
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 58
        },
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 40
        },
        {
          message:
            "Conditionally rendered repeated component 'OuterComponent' expected to have a 'key' attribute.",
          line: 10,
          column: 13,
          endLine: 10,
          endColumn: 36
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <OuterComponent v-if="showOuterComponent">
              <InnerComponent v-if="showInnerComponent1" />
              <InnerComponent v-else />
            </OuterComponent>
            <InnerComponent v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <OuterComponent v-if="showOuterComponent">
              <InnerComponent key="inner-component-1" v-if="showInnerComponent1" />
              <InnerComponent key="inner-component-2" v-else />
            </OuterComponent>
            <InnerComponent v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            OuterComponent,
            InnerComponent
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 60
        },
        {
          message:
            "Conditionally rendered repeated component 'InnerComponent' expected to have a 'key' attribute.",
          line: 6,
          column: 15,
          endLine: 6,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <ComponentA v-if="foo" />
            <ComponentA v-else-if="bar" />
            <ComponentB v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA,
            ComponentB
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <ComponentA key="component-a-1" v-if="foo" />
            <ComponentA key="component-a-2" v-else-if="bar" />
            <ComponentB v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA,
            ComponentB
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 5,
          column: 13,
          endLine: 5,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <ComponentA v-if="foo" />
            <ComponentB v-else-if="bar" />
            <ComponentA v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA,
            ComponentB
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <ComponentA key="component-a-1" v-if="foo" />
            <ComponentB v-else-if="bar" />
            <ComponentA key="component-a-2" v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA,
            ComponentB
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 6,
          column: 13,
          endLine: 6,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <ComponentA v-if="foo" />
            <ComponentA v-else />

            <ComponentA v-if="bar" />
            <ComponentA v-else-if="baz" />
            <ComponentA v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <ComponentA key="component-a-1" v-if="foo" />
            <ComponentA key="component-a-2" v-else />

            <ComponentA key="component-a-3" v-if="bar" />
            <ComponentA key="component-a-4" v-else-if="baz" />
            <ComponentA key="component-a-5" v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 5,
          column: 13,
          endLine: 5,
          endColumn: 34
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 7,
          column: 13,
          endLine: 7,
          endColumn: 38
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 43
        },
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 9,
          column: 13,
          endLine: 9,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <ComponentA v-if="foo" :key="id" />
            <ComponentA v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA
          }
        }
        </script>
        `,
      output: `
        <template>
          <div>
            <ComponentA v-if="foo" :key="id" />
            <ComponentA key="component-a-2" v-else />
          </div>
        </template>
        <script>
        export default {
          components: {
            ComponentA
          }
        }
        </script>
        `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'ComponentA' expected to have a 'key' attribute.",
          line: 5,
          column: 13,
          endLine: 5,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <my-component v-if="a" />
            <my-component v-else key="my-component-1" />
          </div>
        </template>
      `,
      output: `
        <template>
          <div>
            <my-component key="my-component-2" v-if="a" />
            <my-component v-else key="my-component-1" />
          </div>
        </template>
      `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'my-component' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <my-component v-if="a" />
            <my-component v-else :key="'my-component-1'" />
          </div>
        </template>
      `,
      output: `
        <template>
          <div>
            <my-component key="my-component-2" v-if="a" />
            <my-component v-else :key="'my-component-1'" />
          </div>
        </template>
      `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'my-component' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <my-component v-if="a" />
            <my-component v-else :key="\`my-component-1\`" />
          </div>
        </template>
      `,
      output: `
        <template>
          <div>
            <my-component key="my-component-2" v-if="a" />
            <my-component v-else :key="\`my-component-1\`" />
          </div>
        </template>
      `,
      errors: [
        {
          message:
            "Conditionally rendered repeated component 'my-component' expected to have a 'key' attribute.",
          line: 4,
          column: 13,
          endLine: 4,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" key="card" />
            <DetailsCard v-else key="card" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key 'card' in conditional branches.",
          line: 5,
          column: 33,
          endLine: 5,
          endColumn: 43
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" key="card" />
            <DetailsCard v-else :key="'card'" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key 'card' in conditional branches.",
          line: 5,
          column: 33,
          endLine: 5,
          endColumn: 46
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" :key="String(id)" />
            <DetailsCard v-else :key="String(id)" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key 'String(id)' in conditional branches.",
          line: 5,
          column: 34,
          endLine: 5,
          endColumn: 51
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" key="card" />
            <!-- Keep the conditional chain intact. -->
            <DetailsCard v-else-if="details" key="card" />
            <FallbackCard v-else key="card" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key 'card' in conditional branches.",
          line: 6,
          column: 46,
          endLine: 6,
          endColumn: 56
        },
        {
          message: "Duplicate key 'card' in conditional branches.",
          line: 7,
          column: 34,
          endLine: 7,
          endColumn: 44
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" v-bind:key="String(id)" />
            <DetailsCard v-else v-bind:key="String(id)" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key 'String(id)' in conditional branches.",
          line: 5,
          column: 33,
          endLine: 5,
          endColumn: 56
        }
      ]
    }
,
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <SummaryCard v-if="summary" key />
            <DetailsCard v-else key="" />
          </div>
        </template>
      `,
      output: null,
      errors: [
        {
          message: "Duplicate key '' in conditional branches.",
          line: 5,
          column: 33,
          endLine: 5,
          endColumn: 39
        }
      ]
    }
  ]
})
