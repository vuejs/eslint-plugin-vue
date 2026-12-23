/**
 * @fileoverview Report used components
 * @author Michał Sajnóg
 */
import { RuleTester } from '../../eslint-compat'
import rule from '../../../lib/rules/no-unused-components'
import vueEslintParser from 'vue-eslint-parser'

const tester = new RuleTester({
  languageOptions: {
    parser: vueEslintParser,
    ecmaVersion: 2018,
    sourceType: 'module'
  }
})

tester.run('no-unused-components', rule, {
  valid: [
    {
      filename: 'test.vue',
      code: `<template><div>Lorem ipsum</div></template>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <h2>Lorem ipsum</h2>
        </div>
      </template>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <TheButton />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <svg>
          <TheCircle />
        </svg>
      </template>
      <script>
        export default {
          components: {
            TheCircle
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <circle cx="0" cy="0" :d="radius" />
      </template>
      <script>
        export default {}
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component :is="'TheButton'" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="TheButton" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <theButton />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="theButton" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <the-button />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <the-button />
        </div>
      </template>
      <script>
        export default {
          components: {
            theButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="the-button" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <The-button />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="The-button" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <The-Button />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="The-Button" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <the-Button />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="the-Button" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <the-button />
          <next_Button />
        </div>
      </template>
      <script>
        export default {
          components: {
            'the-button': TheButton,
            'next_Button': NextButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <component is="the-button" />
          <component is="next_Button" />
        </div>
      </template>
      <script>
        export default {
          components: {
            'the-button': TheButton,
            'next_Button': NextButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div>
          <h2>Lorem ipsum</h2>
          <component is="TheButton" />
        </div>
      </template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `<template>
        <div id="app">
          <Header></Header>
          <div class="content">
            <router-view></router-view>
          </div>
          <Footer />
        </div>
      </template>
      <script>
        import Header from 'components/Layout/Header';
        import Footer from 'components/Layout/Footer';

        export default {
          name: 'App',
          components: {
            Header,
            Footer,
          },
        };
      </script>`
    },

    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <component :is="dynamicComponent"></component>
        </div>
      </template>
      <script>
        import Foo from 'components/Foo';
        import Bar from 'components/Bar';

        export default {
          components: {
            Foo,
            Bar
          },
          computed: {
            dynamicComponent() {
              return '...'
            }
          }
        }
      </script>`,
      options: [{ ignoreWhenBindingPresent: true }]
    },

    // Ignore when `render` is used instead of template
    {
      filename: 'test.vue',
      code: `
      <script>
        export default {
          components: {
            TheButton
          },
          render() {
            return
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template src="./test.html" />
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template src="./test.html"></template>
      <script>
        export default {
          components: {
            TheButton
          }
        }
      </script>`
    },

    // empty `:is`
    {
      filename: 'test.vue',
      code: `
      <template>
        <component :is=""></component>
      </template>`
    },

    // computed properties
    {
      filename: 'test.vue',
      code: `
      <template>
        <div />
      </template>
      <script>
        export default {
          components: {
            [foo.bar]: baz
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <div />
      </template>
      <script>
        export default {
          components: {
            [foo]: Bar
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
      <template>
        <foo />
      </template>
      <script>
        export default {
          components: {
            ['foo']: Foo
          }
        }
      </script>`
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div v-is="'CustomComponent'" />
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
          <div is="vue:CustomComponent" />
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

    // Vue tries the used name, its camelized form and its capitalized camelized form
    {
      filename: 'test.vue',
      code: `
        <template>
          <myCoolComponent />
        </template>
        <script>
          export default {
            components: {
              MyCoolComponent
            },
          }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <my-cool-component />
        </template>
        <script>
          export default {
            components: {
              myCoolComponent
            },
          }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <component is="my-cool-component" />
        </template>
        <script>
          export default {
            components: {
              myCoolComponent
            },
          }
        </script>
      `
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <component :is="null" />
          <my-comp />
        </template>
        <script>
          export default {
            components: {
              MyComp
            },
          }
        </script>
      `
    }
  ],
  invalid: [
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <h2>Lorem ipsum</h2>
          </div>
        </template>
        <script>
          export default {
            components: {
              TheButton
            },
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "TheButton" component has been registered but not used.',
          line: 10,
          column: 15,
          endLine: 10,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <h2>Lorem ipsum</h2>
            <the_button />
          </div>
        </template>
        <script>
          export default {
            components: {
              TheButton
            },
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "TheButton" component has been registered but not used.',
          line: 11,
          column: 15,
          endLine: 11,
          endColumn: 24
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <h2>Lorem ipsum</h2>
            <TheButton />
          </div>
        </template>
        <script>
          export default {
            components: {
              'the-button': TheButton
            },
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "the-button" component has been registered but not used.',
          line: 11,
          column: 15,
          endLine: 11,
          endColumn: 38
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <component :is="\`OtherComponent\`" />
        </template>
        <script>
          export default {
            components: {
              TheButton
            }
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "TheButton" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 24
        }
      ]
    },
    // Setting: ignoreWhenBindingPresent
    {
      filename: 'test.vue',
      code: `
      <template>
        <div>
          <component :is="dynamicComponent"></component>
        </div>
      </template>
      <script>
        import Foo from 'components/Foo';
        import Bar from 'components/Bar';

        export default {
          components: {
            Foo,
            Bar
          },
          computed: {
            dynamicComponent() {
              return '...'
            }
          }
        }
      </script>`,
      options: [{ ignoreWhenBindingPresent: false }],
      errors: [
        {
          message: 'The "Foo" component has been registered but not used.',
          line: 13,
          column: 13,
          endLine: 13,
          endColumn: 16
        },
        {
          message: 'The "Bar" component has been registered but not used.',
          line: 14,
          column: 13,
          endLine: 14,
          endColumn: 16
        }
      ]
    },

    // empty `:is`
    {
      filename: 'test.vue',
      code: `
      <template>
        <component :is=""></component>
      </template>
      <script>
        export default {
          components: {
            Foo,
          },
        }
      </script>`,
      errors: [
        {
          message: 'The "Foo" component has been registered but not used.',
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 16
        }
      ]
    },

    // computed properties
    {
      filename: 'test.vue',
      code: `
      <template>
        <div />
      </template>
      <script>
        export default {
          components: {
            ['foo']: Foo,
            [\`bar\`]: Bar,
            ['baz']: Baz,
            [qux]: Qux,
            ...components,
            quux,
          }
        }
      </script>`,
      errors: [
        {
          message: 'The "foo" component has been registered but not used.',
          line: 8,
          column: 13,
          endLine: 8,
          endColumn: 25
        },
        {
          message: 'The "bar" component has been registered but not used.',
          line: 9,
          column: 13,
          endLine: 9,
          endColumn: 25
        },
        {
          message: 'The "baz" component has been registered but not used.',
          line: 10,
          column: 13,
          endLine: 10,
          endColumn: 25
        },
        {
          message: 'The "quux" component has been registered but not used.',
          line: 13,
          column: 13,
          endLine: 13,
          endColumn: 17
        }
      ]
    },

    // Many components and one in middle is no present
    {
      filename: 'test.vue',
      code: `
        <template>
          <div>
            <Foo />
            <fio.fio />
            <baz />
          </div>
        </template>
        <script>
          export default {
            components: {
              Foo,
              'fio.fio': FioFio,
              Bar,
              Baz
            },
          }
        </script>
      `,
      errors: [
        {
          message: 'The "Bar" component has been registered but not used.',
          line: 14,
          column: 15,
          endLine: 14,
          endColumn: 18
        }
      ]
    },

    // Vue does not lower the first letter, so these do not resolve to the registered component
    {
      filename: 'test.vue',
      code: `
        <template>
          <MyCoolComponent />
        </template>
        <script>
          export default {
            components: {
              myCoolComponent
            },
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "myCoolComponent" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 30
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <The-component />
        </template>
        <script>
          export default {
            components: {
              theComponent
            },
          }
        </script>
      `,
      errors: [
        {
          message:
            'The "theComponent" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 27
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <Foo />
        </template>
        <script>
          export default {
            components: {
              foo
            },
          }
        </script>
      `,
      errors: [
        {
          message: 'The "foo" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 18
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <component is="Foo" />
        </template>
        <script>
          export default {
            components: {
              foo
            },
          }
        </script>
      `,
      errors: [
        {
          message: 'The "foo" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 18
        }
      ]
    },
    {
      filename: 'test.vue',
      code: `
        <template>
          <component :is="1" />
        </template>
        <script>
          export default {
            components: {
              MyComp
            },
          }
        </script>
      `,
      errors: [
        {
          message: 'The "MyComp" component has been registered but not used.',
          line: 8,
          column: 15,
          endLine: 8,
          endColumn: 21
        }
      ]
    }
  ]
})
