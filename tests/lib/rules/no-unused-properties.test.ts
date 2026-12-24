/**
 * @fileoverview Disallow unused properties, data and computed properties.
 * @author Learning Equality
 */
import type { Linter as ESLintLinter } from 'eslint'
import { RuleTester, Linter } from '../../eslint-compat'
import assert from 'node:assert'
import rule from '../../../lib/rules/no-unused-properties'
import noUnusedComponents from '../../../lib/rules/no-unused-components'
import { getTypeScriptFixtureTestOptions } from '../../test-utils/typescript'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2020,
    sourceType: 'module'
  }
})

const allOptions = [
  { groups: ['props', 'computed', 'data', 'asyncData', 'methods', 'setup'] }
]
const deepDataOptions = [{ groups: ['data'], deepData: true }]

const unreferencedOptions = {
  // Report errors when accessing via unknown property, e.g. this[varName]
  unknownMemberAsUnreferenced: [
    {
      groups: ['computed'],
      unreferencedOptions: ['unknownMemberAsUnreferenced']
    }
  ],
  // Report errors when returning this
  returnAsUnreferenced: [
    {
      groups: ['computed'],
      unreferencedOptions: ['returnAsUnreferenced']
    }
  ],
  // Report all
  all: [
    {
      groups: ['computed'],
      unreferencedOptions: [
        'unknownMemberAsUnreferenced',
        'returnAsUnreferenced'
      ]
    }
  ]
}

tester.run('no-unused-properties', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `
        <script setup lang="ts">
        const props = withDefaults(
          defineProps<{ height?: string; barWidth?: number }>(),
          { height: '300px', barWidth: 20 }
        )
        </script>
        <style scoped lang="scss">
        .chart { height: v-bind('props.height'); }
        .bar { border-radius: v-bind('props.barWidth / 2 + "px"'); }
        </style>
      `,
      languageOptions: {
        parserOptions: { parser: '@typescript-eslint/parser' }
      }
    },
    // vuex getters
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(["bar"]),
            },
            methods: {
              baz() {
                return this.bar
              }
            }
          }
        </script>
        <template>
          {{ baz() }}
        </template>
      `,
      options: allOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(['count']),
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(['count1', 'count2'])
          }
        </script>
        <template>
          {{ count1 }} {{ count2 }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters({
              count: 'count'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters({
                count: 'count'
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },

    // vuex mutations
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapMutations({
              add: 'increment'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapMutations({
                add: 'increment'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapMutations(['add'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              methods: {
                ...mapMutations(['add'])
              }
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },

    // vuex actions
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions({
                add: 'increment'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions({
              add: 'increment'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(['add'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(['add'])
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },

    // vuex state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState({
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState({
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState({
              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(['count'])
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },

    // pinia getters
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, ["bar"]),
            },
            methods: {
              baz() {
                return this.bar
              }
            }
          }
        </script>
        <template>
          {{ baz() }}
        </template>
      `,
      options: allOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, ['count']),
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(useStore, ['count1', 'count2'])
          }
        </script>
        <template>
          {{ count1 }} {{ count2 }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(useStore, {
              count: 'count'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, {
                count: 'count'
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },

    // pinia actions
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(useStore, {
                add: 'increment'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(useStore, {
              add: 'increment'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(useStore, ['add'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(useStore, ['add'])
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `
    },

    // pinia state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState(useStore, {
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(useStore, {
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState(useStore, {
              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(useStore, ['count'])
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },

    // pinia writable state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapWritableState(useStore, {
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapWritableState(useStore, {
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapWritableState(useStore, {
              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapWritableState(useStore, ['count'])
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `
    },

    // a property used in a script expression
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            created() {
              alert(this.count + 1)
            }
          };
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            created() {
              alert(this.$props.count + 1)
            }
          };
        </script>
      `
    },
    // default options
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data () {
              return {
                foo: 1
              }
            },
            computed: {
              bar() {}
            },
            methods: {
              baz () {}
            }
          };
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            setup () {
              return {
                foo
              }
            },
          };
        </script>
      `
    },

    // a property being watched
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: {
              count: {
                type: Number,
                default: 0
              }
            },
            watch: {
              count() {
                alert('Increased!');
              },
            },
          };
        </script>
      `
    },

    // a property used as a template identifier
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count }}</div>
        </template>
        <script>
          export default {
            props: ['count']
          }
        </script>
      `
    },
    // a property used as a template $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ $props.count }}</div>
        </template>
        <script>
          export default {
            props: ['count']
          }
        </script>
      `
    },
    // a property used as a template $props expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ $props }}</div>
        </template>
        <script>
          export default {
            props: ['count']
          }
        </script>
      `
    },

    // properties used in a template expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count1 + count2 }}</div>
        </template>
        <script>
          export default {
            props: ['count1', 'count2']
          };
        </script>
      `
    },
    // properties used in a template expression as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ $props.count1 + $props.count2 }}</div>
        </template>
        <script>
          export default {
            props: ['count1', 'count2']
          };
        </script>
      `
    },

    // a property used in v-if
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-if="count > 0"></div>
        </template>
        <script>
          export default {
            props: {
              count: {
                type: Number
              }
            }
          };
        </script>
      `
    },
    // a property used in v-if as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-if="$props.count > 0"></div>
        </template>
        <script>
          export default {
            props: {
              count: {
                type: Number
              }
            }
          };
        </script>
      `
    },

    // a property used in v-for
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-for="color in colors">{{ color }}</div>
        </template>
        <script>
          export default {
            props: {
              colors: {
                type: Array,
                default: () => []
              }
            }
          };
        </script>
      `
    },
    // a property used in v-for as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-for="color in $props.colors">{{ color }}</div>
        </template>
        <script>
          export default {
            props: {
              colors: {
                type: Array,
                default: () => []
              }
            }
          };
        </script>
      `
    },

    // a property used in v-html
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-html="message" />
        </template>
        <script>
          export default {
            props: ['message']
          };
        </script>
      `
    },
    // a property used in v-html as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-html="$props.message" />
        </template>
        <script>
          export default {
            props: ['message']
          };
        </script>
      `
    },

    // a property passed in a component
    {
      filename: 'test.vue',
      code: `
        <template>
          <counter :count="count" />
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `
    },
    // a property passed in a component as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <counter :count="$props.count" />
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `
    },

    // a property used in v-on
    {
      filename: 'test.vue',
      code: `
        <template>
          <button @click="alert(count)" />
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `
    },
    // a property used in v-on as $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <button @click="alert($props.count)" />
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `
    },
    // a property used in v-on as $props expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <button @click="alert($props)" />
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `
    },

    // data used in a script expression
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            },
            created() {
              alert(this.count + 1)
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data being watched
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                count: 2
              };
            },
            watch: {
              count() {
                alert('Increased!');
              },
            },
          };
        </script>
      `,
      options: allOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo'],
            watch: {
              'foo.bar'() {
                alert('Increased!');
              },
            },
          };
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo'],
            watch: {
              foo: [
                'bar',
                {
                  handler: 'baz'
                }
              ],
            },
            methods: {
              bar () {},
              baz () {},
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used as a template identifier
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          }
        </script>
      `,
      options: allOptions
    },

    // data used in a template expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count1 + count2 }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                count1: 1,
                count2: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used in v-if
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-if="count > 0"></div>
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used in v-for
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-for="color in colors">{{ color }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                colors: ["purple", "green"]
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used in v-html
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-html="message" />
        </template>
        <script>
          export default {
            data () {
              return {
                message: "<span>Hey!</span>"
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used in v-model
    {
      filename: 'test.vue',
      code: `
        <template>
          <input v-model="count" />
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data passed in a component
    {
      filename: 'test.vue',
      code: `
        <template>
          <counter :count="count" />
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // data used in v-on
    {
      filename: 'test.vue',
      code: `
        <template>
          <button @click="count++" />
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // computed property used in a script expression
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            },
            created() {
              const dummy = this.count + 1;
            }
          };
        </script>
      `,
      options: allOptions
    },

    // computed property being watched
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            },
            watch: {
              count() {
                alert('Increased!');
              },
            },
          };
        </script>
      `,
      options: allOptions
    },

    // computed property used as a template identifier
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count }}</div>
        </template>
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            }
          }
        </script>
      `,
      options: allOptions
    },

    // computed properties used in a template expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count1 + count2 }}</div>
        </template>
        <script>
          export default {
            computed: {
              count1() {
                return 1;
              },
              count2() {
                return 2;
              }
            }
          }
        </script>
      `,
      options: allOptions
    },

    // computed property used in v-if
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-if="count > 0"></div>
        </template>
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            }
          }
        </script>
      `,
      options: allOptions
    },

    // computed property used in v-for
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-for="color in colors">{{ color }}</div>
        </template>
        <script>
          export default {
            computed: {
              colors() {
                return ["purple", "green"];
              }
            }
          };
        </script>
      `,
      options: allOptions
    },

    // computed property used in v-html
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-html="message" />
        </template>
        <script>
          export default {
            computed: {
              message() {
                return "<span>Hey!</span>";
              }
            }
          };
        </script>
      `,
      options: allOptions
    },

    // computed property used in v-model
    {
      filename: 'test.vue',
      code: `
        <template>
          <input v-model="fullName" />
        </template>
        <script>
          export default {
            data() {
              return {
                firstName: "David",
                lastName: "Attenborough"
              }
            },
            computed: {
              fullName: {
                get() {
                  return this.firstName + ' ' + this.lastName
                },
                set(newValue) {
                  var names = newValue.split(' ')
                  this.firstName = names[0]
                  this.lastName = names[names.length - 1]
                }
              }
            }
          };
        </script>
      `,
      options: allOptions
    },

    // computed property passed in a component
    {
      filename: 'test.vue',
      code: `
        <template>
          <counter :count="count" />
        </template>
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            }
          }
        </script>
      `,
      options: allOptions
    },

    // async data passed in a component
    {
      filename: 'test.vue',
      code: `
        <template>
          <counter :count="foo" />
        </template>
        <script>
          export default {
            asyncData() {
              return {
                foo: 2
              }
            }
          }
        </script>
      `,
      options: allOptions
    },

    // ignores unused data when marked with eslint-disable
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ cont }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                // eslint-disable-next-line
                count: 2
              };
            }
          };
        </script>
      `,
      options: allOptions
    },

    // trace this
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                const vm = this
                fn(vm.count)
              }
            }
          };
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                const vm = this
                const {count} = vm
              }
            }
          };
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                const vm = this
                let count;
                ({count} = vm)
              }
            }
          };
        </script>
      `
    },
    // use rest
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ foo }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            },
            methods: {
              click () {
                const vm = this
                const {...r} = vm
              },
              focus () {
                fn(this.foo)
              },
              blur () {
                const {foo} = this
              },
              keydown () {
                let foo;
                ({foo} = this)
              }
            }
          };
        </script>
      `
    },

    // function trace
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props)
            }
          }

          function fn(p) {
            return fn2(p)
          }
          function fn2(p2) {
            const {...a} = p2
          }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props)
            }
          }

          function fn(a) {
            return a[foo]
          }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props)
            }
          }

          function fn(p) {
            return fnUnknown(p)
          }
        </script>
      `
    },
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/2062
      filename: 'test.vue',
      code: `
        <script>
          import { defineComponent } from 'vue'
          import { useVModels } from '@vueuse/core'

          export default defineComponent({
            props: {
              msg: {
                type: String,
                required: true
              }
            },
            setup(props, { emit }) {
              const { msg: msgModel } = useVModels(props, emit)

              return {
                msgModel
              }
            }
          })
        </script>
      `
    },
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/2495
      filename: 'test.vue',
      code: `
        <script setup>
          import { useExample } from '@/utils/example'

          const props = defineProps({ example: Boolean })
          const { text } = useExample(props)
        </script>

        <template>
          {{ text }}
        </template>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          import * as helpers from './helpers'

          export default {
            props: ['foo', 'bar'],
            setup (props) {
              helpers.useExample(props)
            }
          }
        </script>
      `
    },

    // render & functional
    {
      filename: 'test.js',
      code: `
      Vue.component('smart-list', {
        functional: true,
        props: {
          items: {
            type: Array,
            required: true
          },
          isOrdered: Boolean
        },
        render: function (createElement, context) {
          function appropriateListComponent () {
            var items = context.props.items

            if (items.length === 0)           return EmptyList
            if (typeof items[0] === 'object') return TableList
            if (context.props.isOrdered)      return OrderedList

            return UnorderedList
          }

          return createElement(
            appropriateListComponent(),
            context.data,
            context.children
          )
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, {props}) {
          return createElement('button', props.foo)
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, ctx) {
          return createElement('button', fn(ctx.props))
        }
      })

      function fn(props) {
        return props.foo
      }
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, ctx) {
          return createElement('button', fn(ctx))
        }
      })

      function fn({props}) {
        return props.foo
      }
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, {props:{foo}}) {
          return createElement('button', foo)
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, {props:[bar]}) {
          return createElement('button')
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, {props:bar={}}) {
          return createElement('button', bar.foo)
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo'],
        render: function (createElement, {...foo}) {
          return createElement('button')
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo', 'bar'],
        render: function (createElement, ctx) {
          const a = ctx.props
          const b = ctx.props
          return createElement('button', a.foo + b.bar)
        }
      })
      `
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo', 'bar'],
        render: function (createElement, {props: a, props: b}) {
          return createElement('button', a.foo + b.bar)
        }
      })
      `
    },
    // render for Vue 3.x
    {
      filename: 'test.vue',
      code: `
      export default {
        props: ['foo'],
        render (props) {
          return h('button', props.foo)
        }
      })
      `
    },
    {
      filename: 'test.vue',
      code: `
      export default {
        props: ['foo'],
        render ({foo}) {
          return h('button', foo)
        }
      })
      `
    },
    {
      filename: 'test.vue',
      code: `
      export default {
        props: ['foo'],
        render (bar) {
          const {...baz} = bar
          return h('button')
        }
      })
      `
    },
    // Vue.js 3.x Template Refs
    {
      filename: 'test.vue',
      code: `
      <template>
        <div ref="root"></div>
      </template>

      <script>
        import { ref, onMounted } from 'vue'

        export default {
          setup() {
            const root = ref(null)

            onMounted(() => {
              // the DOM element will be assigned to the ref after initial render
              console.log(root.value) // <div/>
            })

            return {
              root
            }
          }
        }
      </script>`,
      options: [{ groups: ['props', 'setup'] }]
    },

    // sparse array
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ count }}</div>
        </template>
        <script>
          export default {
            props: [, 'count']
          }
        </script>
        `
    },
    // optional chaining
    {
      filename: 'test.vue',
      code: `
      <script>
        import { ref, onMounted } from 'vue'

        export default {
          props: ['foo', 'bar'],
          methods: {
            fn () {
              fn(this)
            }
          }
        }

        function fn(a) {
          return a?.foo + a?.bar
        }
      </script>`
    },
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        functional: true,
        props: ['foo', 'bar'],
        render: function (createElement, ctx) {
          const a = ctx
          const b = a?.props?.foo
          const c = (a?.props)?.bar
        }
      })
      `
    },
    // handlers
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['foo', 'bar'],
          watch: {
            foo: 'updateFoo',
            bar: {
              handler: 'updateBar',
              immediate: true
            }
          },
          methods: {
            updateFoo() {},
            updateBar() {}
          }
        };
      </script>
      `,
      options: [{ groups: ['props', 'methods'] }]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['foo', 'bar'],
          data () {
            return {
              updateFoo() {},
              updateBar() {}
            }
          },
          watch: {
            foo: 'updateFoo',
            bar: {
              handler: 'updateBar',
              immediate: true
            }
          }
        };
      </script>
      `,
      options: [{ groups: ['props', 'data'] }]
    },
    // contexts
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          data: ({ x }) => ({
              y: x
          })
        };
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          computed: {
            y: (vm) => vm.x * 2
          }
        };
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          computed: {
            y: {
              get: () => this.x * 2
            }
          }
        };
      </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          computed: {
            y: {
              get: () => this.$props.x * 2
            }
          }
        };
      </script>
      `
    },

    // deep data
    {
      filename: 'test.vue',
      code: `
        <template>
         {{ foo.baz.b }}
        </template>
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              a () {
                return this.foo.bar.a
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            created() {
              alert(this.foo)
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            created() {
              fn(this.foo)
            }
          };
          function fn(foo) {
            return foo.bar.a + foo.baz.b
          }
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          {{ foo.bar }}
          {{ foo.baz }}
        </template>
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              a () {
                return this.foo
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <Foo :param="{ a: foo.bar }"></Foo>
        </template>

        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              fn () {
                return {
                  b: this.foo.baz
                }
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <Foo :class="[ foo.bar ]"></Foo>
        </template>

        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              fn () {
                return [this.foo.baz]
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <Foo :param="[ {a: foo.bar} ]"></Foo>
        </template>

        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              fn () {
                return {
                  b: [this.foo.baz]
                }
              }
            }
          };
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              fn () {
                unknown(this.foo.bar)
                f( () => this.foo.baz )
              }
            }
          };

          function f (a) {

          }
        </script>
      `,
      options: deepDataOptions
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div> {{ obj.num.toLocaleString() }} </div>
      </template>
      <script>
      export default {
        data () {
          return {
            obj: { num: 42 }
          }
        }
      }
      </script>`,
      options: deepDataOptions
    },

    // ignore public members
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          data: () => ({
            /** @public */
            publicData: 'foo'
          })
        }
        </script>
      `,
      options: [{ groups: ['data'], ignorePublicMembers: true }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          computed: {
            /** @public */
            unusedComputed() {
              return 'foo'
            }
          }
        }
        </script>
      `,
      options: [{ groups: ['computed'], ignorePublicMembers: true }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          methods: {
            /** @public */
            publicMethod() {}
          }
        }
        </script>
      `,
      options: [{ groups: ['methods'], ignorePublicMembers: true }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
        export default {
          setup() {
            return {
              /** @public */
              publicRef: 3
            }
          }
        }
        </script>
      `,
      options: [{ groups: ['setup'], ignorePublicMembers: true }]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
      </template>
      <script>
      export default {
        props: {
          a: String,
        },
        setup() {
          return {
            /** @public */
            b: 42
          }
        },
        data () {
          return {
            /** @public */
            c: 42
          }
        },
        computed: {
          /** @public */
          d () { return this.a }
        },
        methods: {
          /** @public */
          e () {},
          f:
            /** @public */
            function () {},
          g:
            /** @public */
            () => {},
        },
      }
      </script>`,
      options: [
        {
          groups: ['props', 'data', 'computed', 'methods', 'setup'],
          ignorePublicMembers: true
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
      </template>
      <script>
      export default {
        props: {
          a: String,
        },
        computed: {
          /** @public */
          b () { return this.$props.a },
        },
      }
      </script>`,
      options: [
        {
          groups: ['props', 'computed'],
          ignorePublicMembers: true
        }
      ]
    },

    // expose
    {
      filename: 'test.vue',
      code: `
      <template>
        {{a}}
      </template>
      <script>
      export default {
        expose: ['a', 'b', 'c', 'd'],
        props: ['a'],
        data() {
          return {
            b: 42,
          }
        },
        computed:{
          c() {},
        },
        methods:{
          d() {},
        }
      }
      </script>`,
      options: allOptions
    },

    //style vars
    {
      filename: 'test.vue',
      code: `
        <template>
          <div class="text">hello</div>
        </template>

        <script>
          export default {
            data() {
              return {
                color: 'red',
                font: {
                  size: '2em',
                },
              }
            },
          }
        </script>

        <style>
          .text {
            color: v-bind(color);

            /* expressions (wrap in quotes) */
            font-size: v-bind('font.size');
          }
        </style>
        `
    },

    // toRefs
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/1643
      filename: 'test.vue',
      code: `
      <template>
        <span v-for="(item, index) of pages" :key="index" @click="changePage(item)">
          {{ item }}
        </span>
      </template>

      <script setup lang="ts">
      import {
        computed,
        defineProps,
        toRefs,
        withDefaults,
        defineEmits,
        ComputedRef,
      } from 'vue';
      import { getPagesOnPagination } from '@/libs/pagination';

      const props = withDefaults(
        defineProps<{
          currentPage: number;
          totalRows: number;
          rowsPerPage: number;
        }>(),
        {
          currentPage: 1,
          totalRows: 100,
          rowsPerPage: 10,
        }
      );
      const { currentPage, totalRows, rowsPerPage } = toRefs(props);

      const totalPages = computed(() =>
        Math.ceil(totalRows.value / rowsPerPage.value)
      );

      const pages: ComputedRef<(number | '...')[]> = computed(() =>
        getPagesOnPagination(currentPage.value, totalPages.value)
      );

      const emit = defineEmits<{
        (e: 'changePage', page: number): void;
      }>();

      function changePage(page: number | '...') {
        if (page === '...') {
          return;
        }
        emit('changePage', page);
      }
      </script>

      <style lang="scss" scoped>
      //
      </style>`,
      languageOptions: {
        parserOptions: {
          parser: '@typescript-eslint/parser'
        }
      }
    },

    // Vue2 functional component
    {
      filename: 'test.vue',
      code: `
      <template functional>
        <div>{{props.a}} {{props.b}}</div>
      </template>

      <script>
      export default {
        props: {
          a: String,
          b: String,
        },
      };
      </script>`
    },
    {
      // defineModel
      filename: 'test.vue',
      code: `
      <script setup>
      defineProps(['a'])
      const foo = defineModel('a')
      </script>
      <template>
        {{ foo }}
      </template>
      `
    },

    // props.prop in template
    {
      filename: 'test.vue',
      code: `
      <template>
        {{props}}
      </template>
      <script setup>
      const props = defineProps(['a', 'b', 'c'])
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        {{props.a}}
      </template>
      <script setup>
      const props = defineProps(['a'])
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        {{foo.a}}
      </template>
      <script setup>
      const foo = defineProps(['a'])
      </script>`
    },
    {
      code: `
      <script setup lang="ts">
      const props = defineProps<{ foo: string, bar: string }>()
      </script>
      <template>
      {{ props.foo }}{{ bar }}
      </template>`,
      ...getTypeScriptFixtureTestOptions()
    },
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/2545
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      interface Props {
        foo: string
        // prevent accidentally using min/max instead of minlength/maxlength
        min?: never
        max?: never
      }
      defineProps<Props>()
      </script>
      <template>{{ foo }}</template>`,
      languageOptions: {
        parserOptions: {
          parser: '@typescript-eslint/parser'
        }
      }
    },
    {
      // https://github.com/vuejs/eslint-plugin-vue/issues/2545
      filename: 'test.vue',
      code: `
      <script setup lang="ts">
      defineProps<{ foo: string, min?: never }>()
      </script>
      <template>{{ foo }}</template>`,
      languageOptions: {
        parserOptions: {
          parser: '@typescript-eslint/parser'
        }
      }
    },
    // used inject
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['foo'],
            methods: {
              bar() {
                return this.foo
              }
            }
          }
        </script>
      `,
      options: [{ groups: ['inject'] }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['foo', 'bar'],
            methods: {
              baz() {
                return this.foo + this.bar
              }
            }
          }
        </script>
      `,
      options: [{ groups: ['inject'] }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['foo'],
          }
        </script>
        <template>
          {{ foo }}
        </template>
      `,
      options: [{ groups: ['inject'] }]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: {
              foo: {
                from: 'foo',
                default: 'default value'
              }
            },
            methods: {
              test() {
                return this.foo
              }
            }
          }
        </script>
      `,
      options: [{ groups: ['inject'] }]
    },
    {
      // inject: not in groups config
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['unused'],
          }
        </script>
      `,
      options: [{ groups: ['props'] }]
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        <template><div /></template>
        <script setup>
        const input = defineProps({ tone: String, unused: String })
        </script>
        <style>
        .label { color: v-bind(input.tone); }
        </style>
      `,
      errors: [
        {
          message: "'unused' of property found, but never used.",
          line: 4,
          column: 51,
          endLine: 4,
          endColumn: 57
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script setup>
        defineProps({ tone: String })
        const props = { tone: 'red' }
        </script>
        <style>
        .label { color: v-bind('props.tone'); }
        </style>
      `,
      errors: [
        {
          message: "'tone' of property found, but never used.",
          line: 3,
          column: 23,
          endLine: 3,
          endColumn: 27
        }
      ]
    },
    // vuex unused mutations
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapMutations({
              add2: 'increment',
              add: 'iqwnei'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapMutations({
                add2: 'increment',
                add: 'inrement'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapMutations(['add', 'add2'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 4,
          column: 43,
          endLine: 4,
          endColumn: 49
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              methods: {
                ...mapMutations(['add', 'add2'])
              }
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 6,
          column: 41,
          endLine: 6,
          endColumn: 47
        }
      ]
    },

    // vuex unused actions
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions({
                add2: 'increment',
                add: 'qweqwqewqwe'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions({
              add2: 'increment',
              add: 'inasdasda'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(['add', 'add2'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 4,
          column: 41,
          endLine: 4,
          endColumn: 47
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(['add', 'add2'])
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 5,
          column: 37,
          endLine: 5,
          endColumn: 43
        }
      ]
    },

    // vuex unused state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState({
              count2: state => state.todosCount,
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 48
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState({
                count2: state => state.todosCount,
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 50
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState({
              count2 (state) {
                return state.todosCount
              },

              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 7,
          endColumn: 16
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(['count', 'count2', 'count3'])
            }
          }
        </script>
        <template>
          {{ count2 }} {{ count3 }}
        </template>
      `,
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 5,
          column: 28,
          endLine: 5,
          endColumn: 35
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState({
              count: 'todosCount',
              count2: 'someCount'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 15,
          endLine: 6,
          endColumn: 34
        }
      ]
    },

    // vuex unused getters
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(['count', 'count2']),
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 39,
          endLine: 5,
          endColumn: 47
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(['count1', 'count2', 'count'])
          }
        </script>
        <template>
          {{ count1 }} {{ count2 }}
        </template>
      `,
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 4,
          column: 55,
          endLine: 4,
          endColumn: 62
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters({
              count2: 'count',
              count: 'count'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters({
                count: 'count',
                count3: 'count2'
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count3' of computed property found, but never used.",
          line: 7,
          column: 17,
          endLine: 7,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters({
                a: { b :'c' }, // This is an invalid definition, but it does not use "a".
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'a' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters([
                "a",
                a['foo'] // cannot be inferred.
              ])
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'a' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 20
        }
      ]
    },

    // pinia unused actions
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(useStore, {
                add2: 'increment',
                add: 'qweqwqewqwe'
              })
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(useStore, {
              add2: 'increment',
              add: 'inasdasda'
            })
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: mapActions(useStore, ['add', 'add2'])
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 4,
          column: 51,
          endLine: 4,
          endColumn: 57
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            methods: {
              ...mapActions(useStore, ['add', 'add2'])
            }
          }
        </script>
        <template>
          {{ add() }}
        </template>
      `,
      errors: [
        {
          message: "'add2' of method found, but never used.",
          line: 5,
          column: 47,
          endLine: 5,
          endColumn: 53
        }
      ]
    },

    // pinia unused state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState(useStore, {
              count2: state => state.todosCount,
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 48
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(useStore, {
                count2: state => state.todosCount,
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 50
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState(useStore, {
              count2 (state) {
                return state.todosCount
              },

              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 7,
          endColumn: 16
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapState(useStore, ['count', 'count2', 'count3'])
            }
          }
        </script>
        <template>
          {{ count2 }} {{ count3 }}
        </template>
      `,
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 5,
          column: 38,
          endLine: 5,
          endColumn: 45
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapState(useStore, {
              count: 'todosCount',
              count2: 'someCount'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 15,
          endLine: 6,
          endColumn: 34
        }
      ]
    },

    // pinia unused writable state
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapWritableState(useStore, {
              count2: state => state.todosCount,
              count: state => state.todosCount
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 48
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapWritableState(useStore, {
                count2: state => state.todosCount,
                count: state => state.todosCount
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 50
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapWritableState(useStore, {
              count2 (state) {
                return state.todosCount
              },

              count (state) {
                return state.todosCount
              }
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 7,
          endColumn: 16
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapWritableState(useStore, ['count', 'count2', 'count3'])
            }
          }
        </script>
        <template>
          {{ count2 }} {{ count3 }}
        </template>
      `,
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 5,
          column: 46,
          endLine: 5,
          endColumn: 53
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapWritableState(useStore, {
              count: 'todosCount',
              count2: 'someCount'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 6,
          column: 15,
          endLine: 6,
          endColumn: 34
        }
      ]
    },

    // pinia unused getters
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, ['count', 'count2']),
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 49,
          endLine: 5,
          endColumn: 57
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(useStore, ['count1', 'count2', 'count'])
          }
        </script>
        <template>
          {{ count1 }} {{ count2 }}
        </template>
      `,
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 4,
          column: 65,
          endLine: 4,
          endColumn: 72
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: mapGetters(useStore, {
              count2: 'count',
              count: 'count'
            })
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count2' of computed property found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, {
                count: 'count',
                count3: 'count2'
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'count3' of computed property found, but never used.",
          line: 7,
          column: 17,
          endLine: 7,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, {
                a: { b :'c' }, // This is an invalid definition, but it does not use "a".
              })
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'a' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            computed: {
              ...mapGetters(useStore, [
                "a",
                a['foo'] // cannot be inferred.
              ])
            }
          }
        </script>
        <template>
          {{ count }}
        </template>
      `,
      errors: [
        {
          message: "'a' of computed property found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 20
        }
      ]
    },

    // unused property
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ cont }}</div>
        </template>
        <script>
          export default {
            props: ['count']
          };
        </script>
      `,
      errors: [
        {
          message: "'count' of property found, but never used.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 28
        }
      ]
    },

    // unused data
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ cont }}</div>
        </template>
        <script>
          export default {
            data () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: [{ groups: ['props', 'computed', 'data'] }],
      errors: [
        {
          message: "'count' of data found, but never used.",
          line: 9,
          column: 17,
          endLine: 9,
          endColumn: 22
        }
      ]
    },

    // unused async data
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ cont }}</div>
        </template>
        <script>
          export default {
            asyncData () {
              return {
                count: 2
              };
            }
          };
        </script>
      `,
      options: [{ groups: ['props', 'computed', 'data', 'asyncData'] }],
      errors: [
        {
          message: "'count' of async data found, but never used.",
          line: 9,
          column: 17,
          endLine: 9,
          endColumn: 22
        }
      ]
    },

    // unused computed property
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ cont }}</div>
        </template>
        <script>
          export default {
            computed: {
              count() {
                return 2;
              }
            }
          };
        </script>
      `,
      options: [{ groups: ['props', 'computed', 'data'] }],
      errors: [
        {
          message: "'count' of computed property found, but never used.",
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 20
        }
      ]
    },

    // all options
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ foo }}</div>
        </template>
        <script>
          export default {
            props: ['a'],
            data() {
              return {b:1}
            },
            computed: {
              c() {
                return 2;
              }
            },
            methods: {
              d() {}
            },
            setup() {
              return {e:3}
            }
          };
        </script>
      `,
      options: allOptions,
      errors: [
        {
          message: "'a' of property found, but never used.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 24
        },
        {
          message: "'b' of data found, but never used.",
          line: 9,
          column: 23,
          endLine: 9,
          endColumn: 24
        },
        {
          message: "'c' of computed property found, but never used.",
          line: 12,
          column: 15,
          endLine: 12,
          endColumn: 16
        },
        {
          message: "'d' of method found, but never used.",
          line: 17,
          column: 15,
          endLine: 17,
          endColumn: 16
        },
        {
          message:
            "'e' of property returned from `setup()` found, but never used.",
          line: 20,
          column: 23,
          endLine: 20,
          endColumn: 24
        }
      ]
    },

    // trace this
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                fn(vm.count)
              }
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'count' of property found, but never used.",
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                const {count} = vm
              }
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'count' of property found, but never used.",
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 28
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['count'],
            methods: {
              click () {
                let count;
                ({count} = vm)
              }
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'count' of property found, but never used.",
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 28
        }
      ]
    },

    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props:['foo', 'bar'],
            setup(props) {
              return fn(props.foo)
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 27,
          endLine: 4,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props:['foo', 'bar'],
            setup({foo}) {
              return fn(foo)
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 27,
          endLine: 4,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props:['foo', 'bar'],
            setup(...foo) {
              return fn(foo)
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 4,
          column: 20,
          endLine: 4,
          endColumn: 25
        },
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 27,
          endLine: 4,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props:['foo', 'bar'],
            setup([foo]) {
              return fn(foo)
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 4,
          column: 20,
          endLine: 4,
          endColumn: 25
        },
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 27,
          endLine: 4,
          endColumn: 32
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props:['foo', 'bar'],
            setup(props) {
              props = 'foo'
            }
          };
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 4,
          column: 20,
          endLine: 4,
          endColumn: 25
        },
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 27,
          endLine: 4,
          endColumn: 32
        }
      ]
    },

    // function trace
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar'],
            methods: {
              click () {
                const vm = this
                fn(vm)

                fn(vm.vm.bar)
              }
            }
          }

          function fn(vm) {
            return vm.foo
          }
        </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 28,
          endLine: 4,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props)
              fn3(props)
            }
          }

          function fn(p) {
            return fn2(p)
          }
          function fn2(p2) {
            return p2.foo
          }
          function fn3({bar}) {}
        </script>
      `,
      errors: [
        {
          message: "'baz' of property found, but never used.",
          line: 4,
          column: 35,
          endLine: 4,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar'],
            setup (props) {
              fn(props)

              fn(props)
            },
            methods: {
              click(e) {
                fn2(e)
                fn(this)
              }
            }
          }

          function fn(p) {
            return fn(p)
          }
          function fn2(p2) {
            return p2.foo
          }
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 26
        },
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 28,
          endLine: 4,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          const fnVar = (p) => p.baz
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(a, b, props)
              fnVar(props)
            }
          }

          function fn(a, b) {
            return a.foo + b.bar
          }
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 5,
          column: 21,
          endLine: 5,
          endColumn: 26
        },
        {
          message: "'bar' of property found, but never used.",
          line: 5,
          column: 28,
          endLine: 5,
          endColumn: 33
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props, props)
            }
          }

          function fn(a, b) {
            return a.foo + b.bar
          }
        </script>
      `,
      errors: [
        {
          message: "'baz' of property found, but never used.",
          line: 4,
          column: 35,
          endLine: 4,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn.fn(props, props)
            }
          }

          function fn(a, b) {
            return a.foo + b.bar
          }
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 4,
          column: 21,
          endLine: 4,
          endColumn: 26
        },
        {
          message: "'bar' of property found, but never used.",
          line: 4,
          column: 28,
          endLine: 4,
          endColumn: 33
        },
        {
          message: "'baz' of property found, but never used.",
          line: 4,
          column: 35,
          endLine: 4,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          let fnLet = function foo(p){p.foo}
          var fnVar = function foo(p){p.bar}
          var fnVar = function foo(p){p.bar}
          export default {
            props: ['foo', 'bar', 'baz'],
            setup (props) {
              fn(props)
              fn3(props)
              fn4(props)
              fnLet(props)
              fnVar(props)
            }
          }

          function fn(a) {
            a(fn2)
            return fn2.fn2(a)
          }
          function fn2(a) {
            return a.foo
          }
          function fn3(b) {
            foo[b]
          }
          function fn4(b) {
            const foo = {b}
          }
        </script>
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 7,
          column: 21,
          endLine: 7,
          endColumn: 26
        },
        {
          message: "'bar' of property found, but never used.",
          line: 7,
          column: 28,
          endLine: 7,
          endColumn: 33
        },
        {
          message: "'baz' of property found, but never used.",
          line: 7,
          column: 35,
          endLine: 7,
          endColumn: 40
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          import { useExample } from './example'

          export default {
            props: ['foo', 'bar'],
            setup (props) {
              useExample(props.foo)
            }
          }
        </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 6,
          column: 28,
          endLine: 6,
          endColumn: 33
        }
      ]
    },

    // render & not functional
    {
      filename: 'test.js',
      code: `
      Vue.component('MyButton', {
        props: ['foo'],
        render: function (createElement, {props}) {
          return createElement('button', props.foo)
        }
      })
      `,
      errors: [
        {
          message: "'foo' of property found, but never used.",
          line: 3,
          column: 17,
          endLine: 3,
          endColumn: 22
        }
      ]
    },

    // contexts
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          data: () => ({
              y: x
          })
        };
      </script>
      `,
      errors: [
        {
          message: "'x' of property found, but never used.",
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          computed: {
            [(vm) => vm.x * 2]: y
          }
        };
      </script>
      `,
      errors: [
        {
          message: "'x' of property found, but never used.",
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          props: ['x'],
          computed: {
            y: {
              handler: (vm) => vm.z * 2,
              deep: (vm) => vm.x * 2
            }
          }
        };
      </script>
      `,
      errors: [
        {
          message: "'x' of property found, but never used.",
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 22
        }
      ]
    },

    // deep data
    {
      filename: 'test.vue',
      code: `
        <template>
         {{ foo.baz.a }}
        </template>
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            methods: {
              a () {
                return this.foo.bar
              }
            }
          };
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.baz.b' of data found, but never used.",
          line: 14,
          column: 21,
          endLine: 14,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            created() {
              fn(this.foo)
            }
          };
          function fn(b) {
            b.baz()
          }
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar' of data found, but never used.",
          line: 7,
          column: 19,
          endLine: 7,
          endColumn: 22
        },
        {
          message: "'foo.baz.b' of data found, but never used.",
          line: 11,
          column: 21,
          endLine: 11,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            created() {
              fn(this.foo)
            }
          };
          function fn(foo) {
            return foo.bar + foo.baz.b
          }
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.a' of data found, but never used.",
          line: 8,
          column: 21,
          endLine: 8,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                  baz: {
                    b: 1
                  }
                }
              }
            },
            created() {
              fn(this.foo)
              this.foo.baz
            }
          };
          function fn(foo) {
            foo.bar
          }
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.a' of data found, but never used.",
          line: 8,
          column: 21,
          endLine: 8,
          endColumn: 22
        },
        {
          message: "'foo.baz.b' of data found, but never used.",
          line: 11,
          column: 21,
          endLine: 11,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                }
              }
            },
            mounted () {
              if (this.foo.bar) {
              }
            }
          };
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.a' of data found, but never used.",
          line: 8,
          column: 21,
          endLine: 8,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              return {
                foo: {
                  bar: {
                    a: 1
                  },
                }
              }
            },
            methods: {
              fn () {
                return this.foo.bar ? 1 : 2
              }
            }
          };
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.a' of data found, but never used.",
          line: 8,
          column: 21,
          endLine: 8,
          endColumn: 22
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            data() {
              const bar = {
                a: 1
              }
              const baz = {
                a: 1
              }
              return {
                foo: {
                  bar,
                  baz,
                }
              }
            },
            methods: {
              fn () {
                console.log(this.foo.bar + this.foo.baz)
              }
            }
          };
        </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.a' of data found, but never used.",
          line: 6,
          column: 17,
          endLine: 6,
          endColumn: 18
        },
        {
          message: "'foo.baz.a' of data found, but never used.",
          line: 9,
          column: 17,
          endLine: 9,
          endColumn: 18
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
      </template>
      <script>
      export default {
        props: {
          _a: String,
          /** @public Props do not support public. */
          a: String,
        },
        setup() {
          return {
            /** @public */
            b: 42,
            _b: 42
          }
        },
        data () {
          return {
            c: {
              /** @public */
              _c1: 42,
              /** @public */
              _c2: 42
            },
            _c: 42
          }
        },
        computed: {
          /** @public */
          // _eslint-disable-next-line foo
          d () { return this.c._c1 },
          /* non jsdoc @public */
          _d () { return 42 }
        },
        methods: {
          /** @public */
          e () {},
          _e () {},
          f:
            /** @public */
            function () {},
          _f: function () {},
          g:
            /** @public */
            () => {},
          _g: () => {},
        },
      }
      </script>`,
      options: [
        {
          groups: ['props', 'data', 'computed', 'methods', 'setup'],
          ignorePublicMembers: true,
          deepData: true
        }
      ],
      errors: [
        {
          message: "'_a' of property found, but never used.",
          line: 7,
          column: 11,
          endLine: 7,
          endColumn: 13
        },
        {
          message: "'a' of property found, but never used.",
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 12
        },
        {
          message:
            "'_b' of property returned from `setup()` found, but never used.",
          line: 15,
          column: 13,
          endLine: 15,
          endColumn: 15
        },
        {
          message: "'c._c2' of data found, but never used.",
          line: 24,
          column: 15,
          endLine: 24,
          endColumn: 18
        },
        {
          message: "'_c' of data found, but never used.",
          line: 26,
          column: 13,
          endLine: 26,
          endColumn: 15
        },
        {
          message: "'_d' of computed property found, but never used.",
          line: 34,
          column: 11,
          endLine: 34,
          endColumn: 13
        },
        {
          message: "'_e' of method found, but never used.",
          line: 39,
          column: 11,
          endLine: 39,
          endColumn: 13
        },
        {
          message: "'_f' of method found, but never used.",
          line: 43,
          column: 11,
          endLine: 43,
          endColumn: 13
        },
        {
          message: "'_g' of method found, but never used.",
          line: 47,
          column: 11,
          endLine: 47,
          endColumn: 13
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
      </template>
      <script>
      export default {
        // Edge case
        data: [
          /** @public doesn't public supports array style */
          'a',
          /** @public doesn't public supports array style */
          'b'
        ]
      }
      </script>`,
      options: [
        {
          groups: ['data'],
          ignorePublicMembers: true,
          deepData: true
        }
      ],
      errors: [
        {
          message: "'a' of data found, but never used.",
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 14
        },
        {
          message: "'b' of data found, but never used.",
          line: 11,
          column: 11,
          endLine: 11,
          endColumn: 14
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        {{a}}
      </template>
      <script setup>
      const props = defineProps(['a', 'b', 'c'])
      props.b
      </script>`,
      errors: [
        {
          message: "'c' of property found, but never used.",
          line: 6,
          column: 44,
          endLine: 6,
          endColumn: 47
        }
      ]
    },

    // expose
    {
      filename: 'test.vue',
      code: `
      <template>
        {{a}}
      </template>
      <script>
      export default {
        expose: ['a', 'c', 'e', 'g'],
        props: ['a', 'b'],
        data() {
          return {
            c: 42,
            d: 42
          }
        },
        computed:{
          e() {},
          f() {}
        },
        methods:{
          g() {},
          h() {}
        }
      }
      </script>`,
      options: allOptions,
      errors: [
        {
          message: "'b' of property found, but never used.",
          line: 8,
          column: 22,
          endLine: 8,
          endColumn: 25
        },
        {
          message: "'d' of data found, but never used.",
          line: 12,
          column: 13,
          endLine: 12,
          endColumn: 14
        },
        {
          message: "'f' of computed property found, but never used.",
          line: 17,
          column: 11,
          endLine: 17,
          endColumn: 12
        },
        {
          message: "'h' of method found, but never used.",
          line: 21,
          column: 11,
          endLine: 21,
          endColumn: 12
        }
      ]
    },

    // toRef, toRefs
    {
      filename: 'test.vue',
      code: `
      <script>
        import {toRefs} from 'vue'

        export default {
          props: ['foo', 'bar'],
          setup(props) {
            const {foo} = toRefs(props)
          },
        }
      </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 6,
          column: 26,
          endLine: 6,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        import {toRef} from 'vue'

        export default {
          props: ['foo', 'bar'],
          setup(props) {
            const foo = toRef(props, 'foo')
          },
        }
      </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 6,
          column: 26,
          endLine: 6,
          endColumn: 31
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        import {toRefs} from 'vue'

        export default {
          data() {
            return {
              foo: {
                bar: {
                  a: 1
                },
                baz: {
                  b: 1
                }
              }
            }
          },
          methods: {
            m () {
              const {foo} = toRefs(this)
              f(foo.value.bar)
            }
          }
        }
      </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.baz' of data found, but never used.",
          line: 12,
          column: 17,
          endLine: 12,
          endColumn: 20
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        import {toRefs} from 'vue'

        export default {
          data() {
            return {
              foo: {
                bar: {
                  a: 1,
                  b: 1,
                },
                baz: {
                  a: 1
                }
              }
            }
          },
          methods: {
            m () {
              const {bar, baz} = toRefs(this.foo)
              f(bar.value.a)
              f(bar.unknown.b)
              f(bar.b)
            }
          }
        }
      </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.b' of data found, but never used.",
          line: 11,
          column: 19,
          endLine: 11,
          endColumn: 20
        },
        {
          message: "'foo.baz.a' of data found, but never used.",
          line: 14,
          column: 19,
          endLine: 14,
          endColumn: 20
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
        import {toRef} from 'vue'

        export default {
          data() {
            return {
              foo: {
                bar: {
                  a: 1,
                  b: 1,
                },
                baz: {
                  a: 1
                }
              }
            }
          },
          methods: {
            m () {
              const bar = toRef(this.foo, 'bar')
              f(bar.value.a)
              f(bar.unknown.b)
              f(bar.b)
            }
          }
        }
      </script>
      `,
      options: deepDataOptions,
      errors: [
        {
          message: "'foo.bar.b' of data found, but never used.",
          line: 11,
          column: 19,
          endLine: 11,
          endColumn: 20
        },
        {
          message: "'foo.baz' of data found, but never used.",
          line: 13,
          column: 17,
          endLine: 13,
          endColumn: 20
        }
      ]
    },

    // Vue2 functional component
    {
      filename: 'test.vue',
      code: `
      <template functional>
        <div>{{a}} {{b}} {{props.c}}</div>
      </template>

      <script>
      export default {
        props: {
          a: String,
          b: String,
        },
      };
      </script>`,
      errors: [
        {
          message: "'a' of property found, but never used.",
          line: 9,
          column: 11,
          endLine: 9,
          endColumn: 12
        },
        {
          message: "'b' of property found, but never used.",
          line: 10,
          column: 11,
          endLine: 10,
          endColumn: 12
        }
      ]
    },

    // unreferencedOptions: unknownMemberAsUnreferenced
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          computed: {
            one () {
              return 1
            },
            two () {
              return 2
            }
          },
          methods: {
            handler () {
              const a = this.one
              const i = 'two'
              return this[i]
            },
          }
        }
      </script>`,
      options: unreferencedOptions.unknownMemberAsUnreferenced,
      errors: [
        {
          message: "'two' of computed property found, but never used.",
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 16
        }
      ]
    },
    // unreferencedOptions: returnAsUnreferenced
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          computed: {
            one () {
              return 1
            },
            two () {
              return 2
            }
          },
          methods: {
            handler () {
              const a = this.one
              return this
            },
          }
        }
      </script>`,
      options: unreferencedOptions.returnAsUnreferenced,
      errors: [
        {
          message: "'two' of computed property found, but never used.",
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 16
        }
      ]
    },
    // unreferencedOptions: returnAsUnreferenced via variable with deepData
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          data () {
            return {
              foo: {
                bar: 1
              },
              baz: 2
            }
          },
          methods: {
            handler () {
              const vm = this
              console.log(vm.baz)
              return vm.foo
            },
          }
        }
      </script>
      `,
      options: [
        {
          groups: ['data'],
          unreferencedOptions: ['returnAsUnreferenced'],
          deepData: true
        }
      ],
      errors: [
        {
          message: "'foo.bar' of data found, but never used.",
          line: 7,
          column: 17,
          endLine: 7,
          endColumn: 20
        }
      ]
    },
    // unreferencedOptions: all
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          computed: {
            one () {
              return 1
            },
            two () {
              return 2
            }
          },
          methods: {
            handler () {
              const a = this.one
              const i = 'two'
              const b = this[i]
              return this
            },
          }
        }
      </script>`,
      options: unreferencedOptions.all,
      errors: [
        {
          message: "'two' of computed property found, but never used.",
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 16
        }
      ]
    },
    // script setup with typescript
    {
      code: `
      <script setup lang="ts">
      import {Props1 as Props} from './test01'
      defineProps<Props>()
      </script>
      <template>
      {{ foo }}{{ bar }}
      </template>`,
      errors: [
        {
          message: "'baz' of property found, but never used.",
          line: 4,
          column: 19,
          endLine: 4,
          endColumn: 24
        }
      ],
      ...getTypeScriptFixtureTestOptions()
    },

    {
      // defineModel
      filename: 'test.vue',
      code: `
      <script setup>
      const m = defineModel()
      console.log(m.value)
      defineModel('a')
      defineModel('unused')
      </script>
      <template>
        {{ a }}
      </template>
      `,
      errors: [
        {
          message: "'unused' of property found, but never used.",
          line: 6,
          column: 19,
          endLine: 6,
          endColumn: 27
        }
      ]
    },

    // a property used as a template $props member expression
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>{{ $props.foo }}</div>
        </template>
        <script>
          export default {
            props: ['foo', 'bar']
          }
        </script>
      `,
      errors: [
        {
          message: "'bar' of property found, but never used.",
          line: 7,
          column: 28,
          endLine: 7,
          endColumn: 33
        }
      ]
    },

    // $props does not mark other groups as used
    {
      filename: 'test.vue',
      code: `
      <template>
        <input v-bind="$props" />
      </template>
      <script>
      export default {
        props: ['value'],
        data() {
          return { count: 0 }
        },
        computed: {
          double() {}
        },
        methods: {
          reset() {}
        },
        setup() {
          return { state: 1 }
        }
      }
      </script>`,
      options: allOptions,
      errors: [
        {
          message: "'count' of data found, but never used.",
          line: 9,
          column: 20,
          endLine: 9,
          endColumn: 25
        },
        {
          message: "'double' of computed property found, but never used.",
          line: 12,
          column: 11,
          endLine: 12,
          endColumn: 17
        },
        {
          message: "'reset' of method found, but never used.",
          line: 15,
          column: 11,
          endLine: 15,
          endColumn: 16
        },
        {
          message:
            "'state' of property returned from `setup()` found, but never used.",
          line: 18,
          column: 20,
          endLine: 18,
          endColumn: 25
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <script>
      export default {
        props: ['value'],
        data() {
          return { count: 0 }
        },
        created() {
          this.$emit('ready', this.$props)
        }
      }
      </script>`,
      options: allOptions,
      errors: [
        {
          message: "'count' of data found, but never used.",
          line: 6,
          column: 20,
          endLine: 6,
          endColumn: 25
        }
      ]
    },

    // props.prop in template
    {
      filename: 'test.vue',
      code: `
      <template>
        {{props.a}}
      </template>
      <script setup>
      const props = defineProps(['a', 'b'])
      </script>`,
      errors: [
        {
          message: "'b' of property found, but never used.",
          line: 6,
          column: 39,
          endLine: 6,
          endColumn: 42
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        {{foo.a}}
      </template>
      <script setup>
      const foo = defineProps(['a', 'b'])
      </script>`,
      errors: [
        {
          message: "'b' of property found, but never used.",
          line: 6,
          column: 37,
          endLine: 6,
          endColumn: 40
        }
      ]
    },
    {
      code: `
      <script setup lang="ts">
      const props = defineProps<{ foo: string, bar: string, baz: string }>()
      </script>
      <template>
      {{ props.foo }}{{ bar }}
      </template>`,
      errors: [
        {
          message: "'baz' of property found, but never used.",
          line: 3,
          column: 61,
          endLine: 3,
          endColumn: 64
        }
      ],
      ...getTypeScriptFixtureTestOptions()
    },
    // unused inject
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['unused'],
          }
        </script>
      `,
      options: [{ groups: ['inject'] }],
      errors: [
        {
          message: "'unused' of inject found, but never used.",
          line: 4,
          column: 22,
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
            inject: ['foo', 'bar'],
            methods: {
              baz() {
                return this.foo
              }
            }
          }
        </script>
      `,
      options: [{ groups: ['inject'] }],
      errors: [
        {
          message: "'bar' of inject found, but never used.",
          line: 4,
          column: 29,
          endLine: 4,
          endColumn: 34
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: ['foo', 'bar', 'baz'],
          }
        </script>
        <template>
          {{ foo }}
        </template>
      `,
      options: [{ groups: ['inject'] }],
      errors: [
        {
          message: "'bar' of inject found, but never used.",
          line: 4,
          column: 29,
          endLine: 4,
          endColumn: 34
        },
        {
          message: "'baz' of inject found, but never used.",
          line: 4,
          column: 36,
          endLine: 4,
          endColumn: 41
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <script>
          export default {
            inject: {
              unused1: {
                from: 'unused1',
                default: 'default1'
              },
              unused2: 'unused2'
            }
          }
        </script>
      `,
      options: [{ groups: ['inject'] }],
      errors: [
        {
          message: "'unused1' of inject found, but never used.",
          line: 5,
          column: 15,
          endLine: 5,
          endColumn: 22
        },
        {
          message: "'unused2' of inject found, but never used.",
          line: 9,
          column: 15,
          endLine: 9,
          endColumn: 22
        }
      ]
    }
  ]
})

// https://github.com/vuejs/eslint-plugin-vue/issues/1789
describe('`vue/no-unused-properties` and `vue/no-unused-components` should not conflict.', () => {
  const linter = new Linter()
  const config: ESLintLinter.Config = {
    files: ['**/*.vue'],
    plugins: {
      vue: {
        rules: {
          'no-unused-components': noUnusedComponents,
          'no-unused-properties': rule
        }
      }
    },
    languageOptions: {
      parser: vueEslintParser,
      ecmaVersion: 2020,
      sourceType: 'module'
    },
    rules: {
      'vue/no-unused-components': 'error',
      'vue/no-unused-properties': 'error'
    }
  }

  it('should not be a false positive when using CSS v-bind().', () => {
    const code = `
      <template></template>
      <script>
        export default {
          props: ['a']
        };
      </script>
      <style>
      a {
        color: v-bind(a);
      }
      </style>`
    assert.deepStrictEqual(linter.verify(code, config, 'test.vue'), [])
  })
})
